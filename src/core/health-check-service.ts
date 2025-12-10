import { AppConfig } from '../utils/config';
import { Deployment } from '../models/deployment';
import { HealthCheckValidator } from '../validators/health-check-validator';
import { logger } from '../utils/logger';

export class HealthCheckService {
  private validator: HealthCheckValidator;
  
  constructor(private config: AppConfig) {
    this.validator = new HealthCheckValidator(config);
  }
  
  async check(deployment: Deployment): Promise<boolean> {
    if (!this.config.validation.enabled) {
      logger.info('Health checks are disabled');
      return true;
    }
    
    logger.info(`Running health checks for deployment ${deployment.id}`);
    
    try {
      const timeout = this.config.validation.healthCheckTimeout || 60000;
      const checks = this.config.validation.requiredChecks || [];
      
      // Run all required health checks
      const results = await Promise.all(
        checks.map(check => this.validator.validate(check, deployment, timeout))
      );
      
      const allPassed = results.every(result => result === true);
      
      if (allPassed) {
        logger.info('All health checks passed');
      } else {
        logger.warn('Some health checks failed');
      }
      
      return allPassed;
    } catch (error) {
      logger.error(`Health check error: ${error}`);
      return false;
    }
  }
}


import { AppConfig } from '../utils/config';
import { DeploymentService } from './deployment-service';
import { RollbackService } from './rollback-service';
import { HealthCheckService } from './health-check-service';
import { Storage } from '../storage/storage';
import { StorageFactory } from '../storage/storage-factory';
import { logger } from '../utils/logger';
import { DeploymentStatus, Deployment } from '../models/deployment';

export class Orchestrator {
  private deploymentService: DeploymentService;
  private rollbackService: RollbackService;
  private healthCheckService: HealthCheckService;
  private storage: Storage;
  
  constructor(private config: AppConfig) {
    this.storage = StorageFactory.create(config.storage);
    this.deploymentService = new DeploymentService(config, this.storage);
    this.rollbackService = new RollbackService(config, this.storage);
    this.healthCheckService = new HealthCheckService(config);
  }
  
  async deploy(environment: string, version: string): Promise<void> {
    logger.info(`Starting deployment: ${version} to ${environment}`);
    
    try {
      // Validate environment
      if (!this.isValidEnvironment(environment)) {
        throw new Error(`Invalid environment: ${environment}`);
      }
      
      // Create deployment record
      const deployment: Deployment = {
        id: this.generateDeploymentId(),
        environment,
        version,
        status: DeploymentStatus.PENDING,
        startedAt: new Date(),
        provider: this.getProviderForEnvironment(environment)
      };
      
      await this.storage.saveDeployment(deployment);
      
      // Execute deployment
      deployment.status = DeploymentStatus.IN_PROGRESS;
      await this.storage.updateDeployment(deployment);
      
      await this.deploymentService.deploy(deployment);
      
      // Run health checks if enabled
      if (this.config.validation.enabled) {
        const healthCheckPassed = await this.healthCheckService.check(deployment);
        if (!healthCheckPassed) {
          logger.warn('Health checks failed, but deployment completed');
          // TODO: implement automatic rollback on health check failure
          // TODO: add configuration option to control rollback behavior on health check failure
        }
      }
      
      deployment.status = DeploymentStatus.COMPLETED;
      deployment.completedAt = new Date();
      await this.storage.updateDeployment(deployment);
      
      // TODO: implement deployment notifications for production environments
      // Should send notifications when production deployments complete or fail
      
      logger.info(`Deployment completed: ${deployment.id}`);
    } catch (error) {
      logger.error(`Deployment failed: ${error}`);
      throw error;
    }
  }
  
  async rollback(environment: string): Promise<void> {
    logger.info(`Starting rollback for environment: ${environment}`);
    
    try {
      const previousDeployment = await this.storage.getLastSuccessfulDeployment(environment);
      if (!previousDeployment) {
        throw new Error(`No previous successful deployment found for ${environment}`);
      }
      
      await this.rollbackService.rollback(environment, previousDeployment.version);
      logger.info(`Rollback completed for ${environment}`);
    } catch (error) {
      logger.error(`Rollback failed: ${error}`);
      throw error;
    }
  }
  
  async getStatus(): Promise<void> {
    const deployments = await this.storage.getAllDeployments();
    
    console.log('\nDeployment Status:');
    console.log('==================');
    
    for (const deployment of deployments) {
      console.log(`${deployment.environment}: ${deployment.version} - ${deployment.status}`);
    }
    
    // TODO: implement deployment history archival to prevent storage bloat
    // Should archive deployments older than configured retention period
  }
  
  private isValidEnvironment(environment: string): boolean {
    const validEnvironments = ['development', 'staging', 'production'];
    return validEnvironments.includes(environment);
  }
  
  private getProviderForEnvironment(environment: string): string {
    // TODO: implement provider selection logic based on environment configuration
    return this.config.providers[0]?.name || 'default';
  }
  
  private generateDeploymentId(): string {
    return `deploy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}


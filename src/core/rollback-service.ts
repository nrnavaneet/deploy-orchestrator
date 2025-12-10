import { AppConfig } from '../utils/config';
import { Storage } from '../storage/storage';
import { ProviderFactory } from '../providers/provider-factory';
import { Provider } from '../providers/provider';
import { logger } from '../utils/logger';

export class RollbackService {
  private provider: Provider;
  
  constructor(
    private config: AppConfig,
    private storage: Storage
  ) {
    this.provider = ProviderFactory.create(this.config.providers[0]);
  }
  
  async rollback(environment: string, targetVersion: string): Promise<void> {
    logger.info(`Rolling back ${environment} to version ${targetVersion}`);
    
    try {
      // Get current deployment
      const currentDeployment = await this.storage.getCurrentDeployment(environment);
      if (!currentDeployment) {
        throw new Error(`No current deployment found for ${environment}`);
      }
      
      // Validate target version exists
      const versionExists = await this.provider.versionExists(targetVersion);
      if (!versionExists) {
        throw new Error(`Target version ${targetVersion} does not exist`);
      }
      
      // Execute rollback
      await this.provider.rollback(environment, targetVersion);
      
      // Update deployment record
      const rollbackDeployment = {
        ...currentDeployment,
        version: targetVersion,
        rolledBack: true,
        rollbackAt: new Date()
      };
      
      await this.storage.saveDeployment(rollbackDeployment);
      
      logger.info(`Rollback completed: ${environment} -> ${targetVersion}`);
    } catch (error) {
      logger.error(`Rollback failed: ${error}`);
      throw error;
    }
  }
  
  // TODO: implement rollback validation to ensure target version is compatible
  // TODO: implement rollback safety checks (e.g., data migration compatibility)
}


import * as fs from 'fs';
import * as path from 'path';
import { Storage } from './storage';
import { Deployment, DeploymentStatus } from '../models/deployment';
import { logger } from '../utils/logger';

export class FileStorage implements Storage {
  private storagePath: string;
  private deploymentsFile: string;
  
  constructor(storagePath: string) {
    this.storagePath = storagePath;
    this.deploymentsFile = path.join(storagePath, 'deployments.json');
    
    // Ensure storage directory exists
    if (!fs.existsSync(storagePath)) {
      fs.mkdirSync(storagePath, { recursive: true });
    }
    
    // Initialize deployments file if it doesn't exist
    if (!fs.existsSync(this.deploymentsFile)) {
      fs.writeFileSync(this.deploymentsFile, JSON.stringify([], null, 2));
    }
  }
  
  async saveDeployment(deployment: Deployment): Promise<void> {
    const deployments = await this.loadDeployments();
    deployments.push(deployment);
    await this.saveDeployments(deployments);
  }
  
  async updateDeployment(deployment: Deployment): Promise<void> {
    const deployments = await this.loadDeployments();
    const index = deployments.findIndex(d => d.id === deployment.id);
    
    if (index === -1) {
      throw new Error(`Deployment ${deployment.id} not found`);
    }
    
    deployments[index] = deployment;
    await this.saveDeployments(deployments);
  }
  
  async getDeployment(id: string): Promise<Deployment | null> {
    const deployments = await this.loadDeployments();
    return deployments.find(d => d.id === id) || null;
  }
  
  async getAllDeployments(): Promise<Deployment[]> {
    return this.loadDeployments();
  }
  
  async getDeploymentsByEnvironment(environment: string): Promise<Deployment[]> {
    const deployments = await this.loadDeployments();
    return deployments.filter(d => d.environment === environment);
  }
  
  async getCurrentDeployment(environment: string): Promise<Deployment | null> {
    const deployments = await this.getDeploymentsByEnvironment(environment);
    
    // Find the most recent deployment that is not rolled back
    const activeDeployments = deployments.filter(d => !d.rolledBack);
    if (activeDeployments.length === 0) {
      return null;
    }
    
    activeDeployments.sort((a, b) => {
      const aTime = a.startedAt.getTime();
      const bTime = b.startedAt.getTime();
      return bTime - aTime;
    });
    
    return activeDeployments[0];
  }
  
  async getLastSuccessfulDeployment(environment: string): Promise<Deployment | null> {
    const deployments = await this.getDeploymentsByEnvironment(environment);
    
    const successfulDeployments = deployments.filter(
      d => d.status === DeploymentStatus.COMPLETED && !d.rolledBack
    );
    
    if (successfulDeployments.length === 0) {
      return null;
    }
    
    successfulDeployments.sort((a, b) => {
      const aTime = a.completedAt?.getTime() || 0;
      const bTime = b.completedAt?.getTime() || 0;
      return bTime - aTime;
    });
    
    return successfulDeployments[0];
  }
  
  // TODO: implement deployment history archival
  // Should archive deployments older than retention period to prevent storage bloat
  // Archived deployments should be moved to separate archive file or removed based on config
  
  private async loadDeployments(): Promise<Deployment[]> {
    try {
      const content = fs.readFileSync(this.deploymentsFile, 'utf-8');
      const data = JSON.parse(content);
      
      if (!Array.isArray(data)) {
        logger.warn('Deployments file does not contain an array, initializing empty');
        return [];
      }
      
      // Convert date strings back to Date objects
      return data.map((d: any) => ({
        ...d,
        startedAt: new Date(d.startedAt),
        completedAt: d.completedAt ? new Date(d.completedAt) : undefined,
        rollbackAt: d.rollbackAt ? new Date(d.rollbackAt) : undefined
      }));
    } catch (error) {
      if (error instanceof SyntaxError) {
        logger.error(`Invalid JSON in deployments file: ${error.message}`);
        // TODO: implement backup/restore mechanism for corrupted files
      } else {
        logger.error(`Failed to load deployments: ${error}`);
      }
      return [];
    }
  }
  
  private async saveDeployments(deployments: Deployment[]): Promise<void> {
    try {
      fs.writeFileSync(this.deploymentsFile, JSON.stringify(deployments, null, 2));
    } catch (error) {
      logger.error(`Failed to save deployments: ${error}`);
      throw error;
    }
  }
}


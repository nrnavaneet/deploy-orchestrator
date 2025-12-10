import { Deployment } from '../models/deployment';

export interface Storage {
  saveDeployment(deployment: Deployment): Promise<void>;
  updateDeployment(deployment: Deployment): Promise<void>;
  getDeployment(id: string): Promise<Deployment | null>;
  getAllDeployments(): Promise<Deployment[]>;
  getDeploymentsByEnvironment(environment: string): Promise<Deployment[]>;
  getCurrentDeployment(environment: string): Promise<Deployment | null>;
  getLastSuccessfulDeployment(environment: string): Promise<Deployment | null>;
  // TODO: add archiveDeployments method for history archival
  // Should archive deployments older than retention period
}


import { Deployment } from '../models/deployment';

export interface Provider {
  deploy(deployment: Deployment): Promise<void>;
  rollback(environment: string, version: string): Promise<void>;
  versionExists(version: string): Promise<boolean>;
  isEnvironmentReady(environment: string): Promise<boolean>;
  isDeploymentStable(deployment: Deployment): Promise<boolean>;
}


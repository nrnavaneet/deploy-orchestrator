import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';

export interface AppConfig {
  orchestrator: OrchestratorConfig;
  providers: ProviderConfig[];
  validation: ValidationConfig;
  storage: StorageConfig;
}

export interface OrchestratorConfig {
  defaultEnvironment: string;
  parallelDeployments: boolean;
  maxConcurrentDeployments: number;
  deploymentTimeout: number;
}

export interface ProviderConfig {
  name: string;
  type: 'aws' | 'azure' | 'gcp';
  credentials: Record<string, string>;
  regions: string[];
}

export interface ValidationConfig {
  enabled: boolean;
  healthCheckTimeout: number;
  requiredChecks: string[];
}

export interface StorageConfig {
  type: 'file' | 'database';
  path?: string;
  connectionString?: string;
  retentionDays?: number; // Days to retain deployment history before archival
}

export function loadConfig(): AppConfig {
  const configPath = path.join(process.cwd(), 'configs', 'deployment.yaml');
  
  if (!fs.existsSync(configPath)) {
    throw new Error(`Configuration file not found: ${configPath}`);
  }
  
  const fileContent = fs.readFileSync(configPath, 'utf-8');
  const config = yaml.parse(fileContent) as AppConfig;
  
  // Validate required fields
  if (!config.orchestrator) {
    throw new Error('Missing orchestrator configuration');
  }
  
  if (!config.providers || config.providers.length === 0) {
    throw new Error('At least one provider must be configured');
  }
  
  // TODO: add validation for provider credentials and required fields
  // TODO: validate storage configuration based on storage type
  
  return config;
}


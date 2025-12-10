export enum DeploymentStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  FAILED = 'failed',
  ROLLED_BACK = 'rolled_back'
}

export interface Deployment {
  id: string;
  environment: string;
  version: string;
  status: DeploymentStatus;
  provider: string;
  startedAt: Date;
  completedAt?: Date;
  rolledBack?: boolean;
  rollbackAt?: Date;
  error?: string;
  metadata?: Record<string, any>;
}


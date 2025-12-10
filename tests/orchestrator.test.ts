import { Orchestrator } from '../src/core/orchestrator';
import { AppConfig } from '../src/utils/config';

describe('Orchestrator', () => {
  const mockConfig: AppConfig = {
    orchestrator: {
      defaultEnvironment: 'staging',
      parallelDeployments: false,
      maxConcurrentDeployments: 2,
      deploymentTimeout: 300000
    },
    providers: [
      {
        name: 'test-provider',
        type: 'aws',
        credentials: { apiKey: 'test-key' },
        regions: ['us-east-1']
      }
    ],
    validation: {
      enabled: true,
      healthCheckTimeout: 60000,
      requiredChecks: ['endpoint']
    },
    storage: {
      type: 'file',
      path: './test-data'
    }
  };
  
  it('should initialize orchestrator', () => {
    const orchestrator = new Orchestrator(mockConfig);
    expect(orchestrator).toBeDefined();
  });
});


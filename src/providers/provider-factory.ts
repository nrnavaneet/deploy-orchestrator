import { ProviderConfig } from '../utils/config';
import { Provider } from './provider';
import { AWSProvider } from './aws-provider';
import { AzureProvider } from './azure-provider';
import { GCPProvider } from './gcp-provider';

export class ProviderFactory {
  static create(config: ProviderConfig): Provider {
    switch (config.type) {
      case 'aws':
        return new AWSProvider(config);
      case 'azure':
        return new AzureProvider(config);
      case 'gcp':
        return new GCPProvider(config);
      default:
        throw new Error(`Unsupported provider type: ${config.type}`);
    }
  }
}


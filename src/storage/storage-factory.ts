import { StorageConfig } from '../utils/config';
import { Storage } from './storage';
import { FileStorage } from './file-storage';
import { DatabaseStorage } from './database-storage';

export class StorageFactory {
  static create(config: StorageConfig): Storage {
    switch (config.type) {
      case 'file':
        if (!config.path) {
          throw new Error('File storage requires a path');
        }
        return new FileStorage(config.path);
      case 'database':
        if (!config.connectionString) {
          throw new Error('Database storage requires a connection string');
        }
        return new DatabaseStorage(config.connectionString);
      default:
        throw new Error(`Unsupported storage type: ${config.type}`);
    }
  }
}


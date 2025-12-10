#!/usr/bin/env node

import { Orchestrator } from './core/orchestrator';
import { loadConfig } from './utils/config';
import { logger } from './utils/logger';

async function main() {
  try {
    const config = loadConfig();
    const orchestrator = new Orchestrator(config);
    
    logger.info('Deploy Orchestrator started');
    
    // CLI argument parsing would go here
    const command = process.argv[2] || 'status';
    
    switch (command) {
      case 'deploy':
        const env = process.argv[3];
        const version = process.argv[4];
        if (!env || !version) {
          logger.error('Usage: deploy <environment> <version>');
          process.exit(1);
        }
        await orchestrator.deploy(env, version);
        break;
      case 'rollback':
        const rollbackEnv = process.argv[3];
        if (!rollbackEnv) {
          logger.error('Usage: rollback <environment>');
          process.exit(1);
        }
        await orchestrator.rollback(rollbackEnv);
        break;
      case 'status':
        await orchestrator.getStatus();
        break;
      default:
        logger.error(`Unknown command: ${command}`);
        process.exit(1);
    }
  } catch (error) {
    logger.error('Fatal error:', error);
    process.exit(1);
  }
}

main();


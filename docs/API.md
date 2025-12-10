# API Reference

## CLI Commands

### Deploy

Deploy a version to an environment:
```bash
npm start deploy <environment> <version>
```

### Rollback

Rollback an environment to a previous version:
```bash
npm start rollback <environment>
```

### Status

Get deployment status:
```bash
npm start status
```

## Configuration

### Orchestrator Config

- `defaultEnvironment`: Default environment for deployments
- `parallelDeployments`: Enable parallel deployment support
- `maxConcurrentDeployments`: Maximum concurrent deployments
- `deploymentTimeout`: Deployment timeout in milliseconds

### Provider Config

- `name`: Provider identifier
- `type`: Provider type (aws, azure, gcp)
- `credentials`: Provider-specific credentials
- `regions`: List of regions for deployment

### Validation Config

- `enabled`: Enable health checks
- `healthCheckTimeout`: Health check timeout in milliseconds
- `requiredChecks`: List of required health check types

### Storage Config

- `type`: Storage type (file, database)
- `path`: Storage path (for file storage)
- `connectionString`: Database connection string (for database storage)


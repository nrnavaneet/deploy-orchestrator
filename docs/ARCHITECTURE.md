# Architecture

## Overview

Deploy Orchestrator is designed to manage infrastructure deployments across multiple cloud providers and environments. The system follows a modular architecture with clear separation of concerns.

## Core Components

### Orchestrator

The main orchestration component that coordinates deployment workflows. It manages:
- Deployment lifecycle
- Rollback operations
- Health check coordination
- State management

### Deployment Service

Handles the actual deployment execution:
- Provider communication
- Deployment validation
- Stability monitoring
- Error handling

### Rollback Service

Manages rollback operations:
- Version validation
- Rollback execution
- State updates

### Health Check Service

Coordinates health validation:
- Multiple check types (endpoint, service, database)
- Timeout handling
- Result aggregation

## Storage

The system supports multiple storage backends:
- **File Storage**: JSON-based file storage for development and small deployments
- **Database Storage**: Relational database storage for production use (planned)

## Providers

Cloud provider integrations:
- **AWS**: Full implementation with API integration
- **Azure**: Basic implementation (SDK integration planned)
- **GCP**: Basic implementation (SDK integration planned)

## Deployment Flow

1. Deployment request received
2. Environment validation
3. Version verification
4. Deployment execution via provider
5. Stability wait period
6. Health check execution (if enabled)
7. State update

## Rollback Flow

1. Rollback request received
2. Previous successful deployment identified
3. Version validation
4. Rollback execution via provider
5. State update

## Configuration

Configuration is managed through YAML files in the `configs/` directory. The system supports:
- Multi-provider configuration
- Environment-specific settings
- Validation rules
- Storage configuration

## Future Enhancements

- Database storage implementation for production use
- Full Azure and GCP SDK integration (currently using REST APIs)
- Advanced health check types (metrics, logs, custom validators)
- Deployment dependency management (database migrations, config updates)
- Parallel deployment support across multiple regions
- Deployment approval workflows for production environments
- Deployment history archival and cleanup policies


# Deploy Orchestrator

A TypeScript-based infrastructure deployment orchestration tool for managing multi-environment deployments across cloud providers.

## Overview

Deploy Orchestrator helps teams automate and coordinate infrastructure deployments across multiple environments (development, staging, production) with support for rollback, health checks, and deployment validation.

## Features

- Multi-environment deployment management
- Deployment rollback capabilities
- Health check integration
- Deployment validation and verification
- Support for multiple cloud providers (AWS, Azure, GCP)
- Deployment history tracking
- Configuration management

## Project Structure

```
deploy-orchestrator/
├── src/
│   ├── core/           # Core orchestration logic
│   ├── providers/      # Cloud provider integrations
│   ├── validators/     # Deployment validation
│   ├── storage/        # State and history storage
│   ├── utils/          # Utility functions
│   └── index.ts        # Entry point
├── configs/            # Configuration files
├── tests/              # Test files
└── docs/               # Documentation
```

## Getting Started

### Prerequisites

- Node.js 18+
- TypeScript 5.3+

### Installation

```bash
npm install
npm run build
```

### Usage

```bash
npm start
```

## Configuration

Configuration files are located in the `configs/` directory. See `configs/deployment.yaml` for deployment settings.

## Documentation

- [Architecture](./docs/ARCHITECTURE.md) - System design and architecture
- [Operations](./docs/OPERATIONS.md) - Operational procedures and best practices
- [API](./docs/API.md) - API reference

## License

MIT


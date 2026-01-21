# Product Management API

## Features
- ✅ RESTful API (CRUD operations)
- ✅ GraphQL API
- ✅ PostgreSQL database
- ✅ RabbitMQ event messaging
- ✅ Docker support
- ✅ CI/CD with GitHub Actions

## Product Stack
- NestJS
- PostgreSQL
- GraphQL
- RabbitMQ
- Docker
- GitHub Actions

## Quick Start

\`\`\`bash
# Start services
docker-compose up -d

# Install dependencies
npm install

# Run development
npm run start:dev
\`\`\`

## API Endpoints

### REST
- GET /products - Get all products
- POST /products - Create product
- GET /products/:id - Get product by ID
- PATCH /products/:id - Update product
- DELETE /products/:id - Delete product

### GraphQL
Access playground at: http://localhost:3000/graphql
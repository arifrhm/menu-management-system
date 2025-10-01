# Menu Management System Backend

A NestJS backend application for managing hierarchical menus with PostgreSQL and Prisma ORM.

## Features

- **Hierarchical Menu Management**: Create, read, update, and delete menus in a tree structure
- **RESTful API**: Complete CRUD operations with proper HTTP status codes
- **Swagger Documentation**: Interactive API documentation
- **Docker Support**: Containerized deployment with PostgreSQL
- **Input Validation**: DTO-based validation with class-validator
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **NestJS**: Framework for building efficient, scalable Node.js server-side applications
- **Prisma**: Next-generation ORM for Node.js and TypeScript
- **PostgreSQL**: Powerful, open-source object-relational database system
- **Docker**: Containerization platform
- **Swagger**: API documentation
- **TypeScript**: Typed superset of JavaScript

## Project Structure

```
src/
 ├── common/          # Common utilities, interceptors, filters
 ├── database/        # Prisma service and database configuration
 ├── menus/           # Menu module
 │    ├── dto/        # Data Transfer Objects
 │    ├── entities/   # Entity definitions
 │    ├── menus.controller.ts
 │    ├── menus.service.ts
 │    └── menus.module.ts
 ├── app.module.ts
 └── main.ts
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/menus` | Get all menus in hierarchical structure |
| GET | `/menus/:id` | Get a specific menu with its children |
| POST | `/menus` | Create a new menu item |
| PUT | `/menus/:id` | Update a menu item |
| DELETE | `/menus/:id` | Delete a menu and its children recursively |
| POST | `/menus/save` | Save menu configuration |

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- Docker (optional, for containerized deployment)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd menu-management-system-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database configuration.

4. **Set up database**
   ```bash
   # Generate Prisma client
   npm run prisma:generate

   # Run database migrations
   npm run prisma:migrate
   ```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Production Mode
```bash
npm run build
npm run start:prod
```

### Using Docker
```bash
# Start the application with PostgreSQL
docker-compose up

# Run in detached mode
docker-compose up -d
```

## Database Setup

### Manual Setup
1. Create a PostgreSQL database
2. Update the `DATABASE_URL` in your `.env` file
3. Run migrations:
   ```bash
   npm run prisma:migrate
   ```

### Docker Setup
The `docker-compose.yml` file includes a PostgreSQL container. Simply run:
```bash
docker-compose up
```

## API Documentation

Once the application is running, access the Swagger documentation at:
```
http://localhost:3000/api
```

## Usage Examples

### Create a Root Menu
```bash
curl -X POST http://localhost:3000/menus \
  -H "Content-Type: application/json" \
  -d '{
    "name": "System Management",
    "menuId": "system"
  }'
```

### Create a Child Menu
```bash
curl -X POST http://localhost:3000/menus \
  -H "Content-Type: application/json" \
  -d '{
    "name": "User Management",
    "parentId": "<parent-menu-id>",
    "menuId": "system"
  }'
```

### Get All Menus (Hierarchical)
```bash
curl http://localhost:3000/menus
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Deployment

### Using Docker
1. Build the Docker image:
   ```bash
   docker build -t menu-management-backend .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 -e DATABASE_URL=<your-database-url> menu-management-backend
   ```

### Cloud Deployment
The application can be deployed to platforms like:
- **Render**
- **Railway**
- **Heroku**
- **AWS ECS**
- **Google Cloud Run**

Make sure to set the appropriate environment variables for your database connection.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `PORT` | Application port | 3000 |
| `NODE_ENV` | Environment mode | development |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the UNLICENSED license.

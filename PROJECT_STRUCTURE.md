# Project Structure

This document provides an overview of the project structure and explains the purpose of each directory and file.

## 📁 Directory Structure

```
backend-starter-kit/
├── src/                          # Source code directory
│   ├── config/                   # Configuration files
│   │   └── env.config.ts         # Environment variables configuration
│   ├── controllers/              # Request/response handlers
│   │   └── user.controller.ts   # User controller (example)
│   ├── database/                 # Database connection layer
│   │   └── connection.ts        # MongoDB connection singleton
│   ├── middlewares/              # Express middlewares
│   │   ├── auth.middleware.ts   # JWT authentication middleware
│   │   ├── error.handler.ts     # Global error handler
│   │   ├── request.logger.ts    # Request logging middleware
│   │   └── validation.middleware.ts # Request validation middleware
│   ├── models/                   # Mongoose models
│   │   └── user.model.ts        # User model (example)
│   ├── repositories/             # Data access layer (Repository pattern)
│   │   └── user.repository.ts   # User repository (example)
│   ├── routes/                   # Route definitions
│   │   ├── index.routes.ts      # Main routes index
│   │   └── user.routes.ts       # User routes (example)
│   ├── services/                 # Business logic layer
│   │   └── user.service.ts      # User service (example)
│   ├── types/                    # TypeScript types and interfaces
│   │   ├── common.types.ts      # Common types
│   │   └── errors.types.ts      # Error types and classes
│   ├── utils/                    # Utility functions
│   │   ├── helpers.ts           # Helper functions
│   │   ├── logger.ts            # Logger utility
│   │   └── response.formatter.ts # API response formatter
│   ├── validations/              # Zod validation schemas
│   │   └── user.validation.ts   # User validation schemas (example)
│   ├── app.ts                    # Express app configuration
│   └── server.ts                 # Server entry point
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
├── nodemon.json                  # Nodemon configuration
├── package.json                  # Node.js dependencies
├── README.md                     # Project documentation
├── tsconfig.json                 # TypeScript configuration
└── PROJECT_STRUCTURE.md          # This file
```

## 🏗️ Architecture Layers

### 1. **Routes Layer** (`src/routes/`)
- Defines HTTP endpoints
- Applies middlewares (auth, validation)
- Maps routes to controllers

### 2. **Controller Layer** (`src/controllers/`)
- Handles HTTP requests and responses
- Validates request data (via middleware)
- Delegates business logic to services
- Formats responses using ResponseFormatter

### 3. **Service Layer** (`src/services/`)
- Contains business logic
- Orchestrates repository calls
- Handles business rules and validations
- Returns ServiceResponse objects

### 4. **Repository Layer** (`src/repositories/`)
- Abstracts data access
- Handles all database operations
- Provides clean interface for services
- Implements Repository pattern

### 5. **Model Layer** (`src/models/`)
- Defines Mongoose schemas
- Contains document interfaces
- Handles data validation at DB level
- Defines virtual fields and methods

## 🔄 Data Flow

```
Request → Routes → Middlewares → Controller → Service → Repository → Database
                                                                         ↓
Response ← Routes ← Controller ← Service ← Repository ← Database
```

## 📝 Adding a New Module

To add a new module (e.g., `Product`), follow these steps:

1. **Create Model** (`src/models/product.model.ts`)
   - Define Mongoose schema
   - Export interface and model

2. **Create Repository** (`src/repositories/product.repository.ts`)
   - Implement IProductRepository interface
   - Add CRUD methods

3. **Create Service** (`src/services/product.service.ts`)
   - Implement IProductService interface
   - Add business logic

4. **Create Controller** (`src/controllers/product.controller.ts`)
   - Add request handlers
   - Use asyncHandler wrapper

5. **Create Validation** (`src/validations/product.validation.ts`)
   - Define Zod schemas
   - Export schemas for routes

6. **Create Routes** (`src/routes/product.routes.ts`)
   - Define endpoints
   - Apply middlewares
   - Map to controllers

7. **Register Routes** (`src/routes/index.routes.ts`)
   - Import product routes
   - Add to main router

## 🎯 Key Principles

### SOLID Principles
- **S**ingle Responsibility: Each class has one reason to change
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Derived classes must be substitutable
- **I**nterface Segregation: Many specific interfaces
- **D**ependency Inversion: Depend on abstractions

### Design Patterns
- **Repository Pattern**: Data access abstraction
- **Service Layer Pattern**: Business logic separation
- **Singleton Pattern**: Database connection
- **Factory Pattern**: App creation
- **Middleware Pattern**: Request processing pipeline

## 🔐 Security Features

- JWT authentication
- Password hashing (bcrypt)
- Input validation (Zod)
- Rate limiting
- CORS protection
- Helmet security headers
- Environment variable validation

## 📊 Error Handling

- Custom error classes (AppError, ValidationError, etc.)
- Global error handler middleware
- Consistent error response format
- Proper HTTP status codes
- Error logging

## 🚀 Best Practices

1. **Type Safety**: Use TypeScript strictly
2. **Error Handling**: Always use asyncHandler
3. **Validation**: Validate all inputs
4. **Logging**: Log important events
5. **Security**: Never expose sensitive data
6. **Testing**: Write unit and integration tests
7. **Documentation**: Document public APIs
8. **Code Style**: Follow ESLint rules

## 📦 Dependencies Overview

### Core
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `typescript` - Type safety

### Security
- `jsonwebtoken` - JWT tokens
- `bcryptjs` - Password hashing
- `helmet` - Security headers
- `cors` - CORS middleware
- `express-rate-limit` - Rate limiting

### Validation
- `zod` - Schema validation

### Utilities
- `dotenv` - Environment variables
- `morgan` - HTTP logging
- `compression` - Response compression

---

For detailed setup instructions, see [README.md](./README.md)


# Backend Starter Kit

A production-ready Node.js backend architecture built with Express, TypeScript, Mongoose, and MongoDB. This starter kit follows SOLID principles and implements a clean, scalable, module-based architecture.

## 🏗️ Architecture

This project follows a **layered architecture** with clear separation of concerns:

```
src/
├── config/          # Configuration management
├── controllers/     # Request/response handlers
├── database/        # Database connection layer
├── middlewares/     # Custom Express middlewares
├── models/          # Mongoose models
├── repositories/    # Data access layer
├── routes/          # Route definitions
├── services/        # Business logic layer
├── types/           # TypeScript interfaces and types
├── utils/           # Utility functions and helpers
├── validations/     # Zod validation schemas
├── app.ts           # Express app configuration
└── server.ts        # Server entry point
```

## ✨ Features

- ✅ **TypeScript** - Full type safety
- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **MongoDB + Mongoose** - NoSQL database with ODM
- ✅ **JWT Authentication** - Secure token-based authentication
- ✅ **Zod Validation** - Type-safe schema validation
- ✅ **Error Handling** - Centralized error handling with custom error classes
- ✅ **Request Logging** - HTTP request logging with Morgan
- ✅ **Security** - Helmet, CORS, rate limiting
- ✅ **SOLID Principles** - Clean, maintainable code architecture
- ✅ **Repository Pattern** - Separation of data access logic
- ✅ **Service Layer** - Business logic abstraction
- ✅ **Response Formatting** - Consistent API response structure
- ✅ **Environment Configuration** - Secure environment variable management
- ✅ **Production Ready** - Error handling, logging, graceful shutdown

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v5 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd backend-starter-kit
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/backend-starter-kit

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Using MongoDB service
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. Run the application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Endpoints

### Health Check
- `GET /api/health` - Server health check

### User Endpoints

#### Public Endpoints
- `POST /api/users` - Create a new user
- `POST /api/users/login` - User login

#### Protected Endpoints (Require Authentication)
- `GET /api/users/me` - Get current user profile
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/users` - Get all users with pagination (Admin only)

### Example API Requests

#### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

#### Get Current User (Protected)
```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🏛️ Architecture Patterns

### Repository Pattern
The repository pattern abstracts data access logic, making it easy to switch databases or add caching:

```typescript
// Repository handles all database operations
const user = await userRepository.findById(id);
```

### Service Layer
Business logic is separated into service classes:

```typescript
// Service handles business logic
const result = await userService.createUser(userData);
```

### Controller Layer
Controllers handle HTTP requests and delegate to services:

```typescript
// Controller handles HTTP request/response
router.post('/', userController.createUser);
```

## 🔒 Security Features

- **Helmet** - Sets security HTTP headers
- **CORS** - Configurable cross-origin resource sharing
- **Rate Limiting** - Prevents abuse and DDoS attacks
- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for password security
- **Input Validation** - Zod schemas for request validation

## 🧪 Adding New Modules

To add a new module (e.g., `Product`), follow this structure:

1. **Model** (`src/models/product.model.ts`)
2. **Repository** (`src/repositories/product.repository.ts`)
3. **Service** (`src/services/product.service.ts`)
4. **Controller** (`src/controllers/product.controller.ts`)
5. **Validation** (`src/validations/product.validation.ts`)
6. **Routes** (`src/routes/product.routes.ts`)
7. **Add to** `src/routes/index.routes.ts`

## 📝 Code Style

- Follow TypeScript best practices
- Use async/await for asynchronous operations
- Implement proper error handling
- Add JSDoc comments for public methods
- Follow SOLID principles
- Use meaningful variable and function names

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Check TypeScript types without building

## 📦 Dependencies

### Production
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `zod` - Schema validation
- `cors` - CORS middleware
- `helmet` - Security headers
- `express-rate-limit` - Rate limiting
- `morgan` - HTTP request logger
- `compression` - Response compression
- `dotenv` - Environment variables

### Development
- `typescript` - TypeScript compiler
- `nodemon` - Development server with hot reload
- `ts-node` - TypeScript execution
- `eslint` - Code linting
- `@types/*` - TypeScript type definitions

## 🚨 Error Handling

The application uses a centralized error handling system:

- Custom error classes (`AppError`, `ValidationError`, `NotFoundError`, etc.)
- Global error handler middleware
- Consistent error response format
- Proper HTTP status codes

## 📊 Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Error details",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🔐 Authentication

JWT tokens are used for authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📈 Best Practices

1. **Environment Variables** - Never commit `.env` files
2. **Error Handling** - Always use try-catch and async handlers
3. **Validation** - Validate all user inputs
4. **Security** - Use parameterized queries, hash passwords
5. **Logging** - Log important events and errors
6. **Testing** - Write unit and integration tests
7. **Documentation** - Document your API endpoints
8. **Code Review** - Review code before merging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC

## 👨‍💻 Author

Backend Starter Kit - Production-ready Node.js backend architecture

---

**Happy Coding! 🚀**


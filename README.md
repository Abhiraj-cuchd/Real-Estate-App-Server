# Real Estate API - Clean Architecture

A modern, scalable Real Estate API built with TypeScript, Express, and Clean Architecture principles.

## 🏗️ Architecture

This project follows Clean Architecture principles with:

- **Domain Layer** (`core/`): Entities, interfaces, and business rules
- **Application Layer** (`application/`): Use cases, services, and DTOs
- **Infrastructure Layer** (`infrastructure/`): External concerns (database, logging, DI)
- **Presentation Layer** (`presentation/`): Controllers, routes, and middleware

## 🚀 Features

- ✅ **Clean Architecture** with clear separation of concerns
- ✅ **SOLID Principles** implementation
- ✅ **Dependency Injection** using Inversify
- ✅ **Comprehensive Logging** with Winston and colors
- ✅ **Type Safety** with TypeScript
- ✅ **Error Handling** with custom error classes
- ✅ **Input Validation** and sanitization
- ✅ **RESTful API** design
- ✅ **Sample Data** for testing

## 📁 Project Structure

```
src/
├── core/                    # Domain layer
│   ├── entities/           # Business entities
│   ├── interfaces/         # Domain interfaces
│   └── errors/            # Custom error classes
├── application/            # Application layer
│   ├── services/          # Business logic services
│   ├── dtos/              # Data transfer objects
│   └── interfaces/        # Service interfaces
├── infrastructure/        # Infrastructure layer
│   ├── repositories/      # Data access implementations
│   ├── logging/          # Logging configuration
│   └── di/               # Dependency injection setup
├── presentation/          # Presentation layer
│   ├── controllers/      # HTTP controllers
│   ├── routes/           # Route definitions
│   └── middleware/       # Express middleware
└── config/               # Configuration files
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-app/server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

## 🏃‍♂️ Running the Application

### Development Mode
```bash
# Option 1: Watch mode with TypeScript compilation
npm run dev

# Option 2: Direct TypeScript execution
npm run dev:ts
```

### Production Mode
```bash
npm run build
npm start
```

## 📚 API Endpoints

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create new property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property
- `GET /api/properties/search` - Search properties with filters
- `GET /api/properties/status/:status` - Get properties by status
- `GET /api/properties/type/:type` - Get properties by type
- `GET /api/properties/price-range` - Get properties by price range
- `GET /api/properties/agent/:agentId` - Get properties by agent

### Agents
- `GET /api/agents` - Get all agents
- `GET /api/agents/:id` - Get agent by ID
- `POST /api/agents` - Create new agent
- `PUT /api/agents/:id` - Update agent
- `DELETE /api/agents/:id` - Delete agent
- `GET /api/agents/active` - Get active agents
- `GET /api/agents/license/:licenseNumber` - Get agent by license

### Health Check
- `GET /api/health` - API health status
- `GET /` - Root endpoint with API information

## 🧪 Sample API Calls

### Create a Property
```bash
curl -X POST http://localhost:3000/api/properties \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Beautiful Family Home",
    "description": "A lovely 3-bedroom house in a quiet neighborhood",
    "price": 350000,
    "type": "RESIDENTIAL",
    "status": "ACTIVE",
    "address": {
      "street": "123 Elm Street",
      "city": "Springfield",
      "state": "IL",
      "zipCode": "62701",
      "country": "USA"
    },
    "features": {
      "bedrooms": 3,
      "bathrooms": 2,
      "sqft": 1800
    },
    "agentId": "agent-1"
  }'
```

### Search Properties
```bash
curl "http://localhost:3000/api/properties/search?type=RESIDENTIAL&minPrice=300000&maxPrice=500000&city=Springfield"
```

### Create an Agent
```bash
curl -X POST http://localhost:3000/api/agents \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Doe",
    "contact": {
      "email": "jane.doe@realestate.com",
      "phone": "+1-555-0789"
    },
    "licenseNumber": "RE345678",
    "specializations": ["Residential", "First-time Buyers"],
    "yearsExperience": 5
  }'
```

## 🔧 Scripts

- `npm run build` - Build the TypeScript project
- `npm start` - Start the production server
- `npm run dev` - Start development with watch mode
- `npm run dev:ts` - Start development with ts-node
- `npm run clean` - Clean build and log files

## 🏗️ Architecture Patterns Used

### SOLID Principles
- **S**ingle Responsibility: Each class has one reason to change
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Derived classes are substitutable for base classes
- **I**nterface Segregation: Many specific interfaces vs one general interface
- **D**ependency Inversion: Depend on abstractions, not concretions

### Design Patterns
- **Repository Pattern**: Data access abstraction
- **Service Pattern**: Business logic encapsulation
- **Dependency Injection**: Loose coupling between components
- **Factory Pattern**: Object creation abstraction

## 🚀 Next Steps

This boilerplate provides a solid foundation. Consider adding:

1. **Database Integration** (PostgreSQL, MongoDB)
2. **Authentication & Authorization** (JWT, OAuth)
3. **File Upload** (AWS S3, Cloudinary)
4. **API Documentation** (Swagger/OpenAPI)
5. **Testing** (Jest, Supertest)
6. **Caching** (Redis)
7. **Rate Limiting**
8. **Email Services**
9. **Background Jobs**
10. **Docker Configuration**

## 📝 Logging

The application uses Winston for structured logging with:
- **Colorized console output** for development
- **File logging** for production
- **Different log levels**: error, warn, info, http, debug
- **Automatic log rotation** (configurable)

Log files are stored in the `logs/` directory:
- `error.log` - Error level logs only
- `combined.log` - All logs

## 🤝 Contributing

1. Follow the established architecture patterns
2. Maintain SOLID principles
3. Add proper error handling
4. Include logging for important operations
5. Write meaningful commit messages

## 📄 License

ISC License - feel free to use this boilerplate for your projects!
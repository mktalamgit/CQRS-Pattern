# CQRS Pattern Sample Application

A comprehensive sample application demonstrating the CQRS (Command Query Responsibility Segregation) pattern using:

- **Backend**: ASP.NET Core 6.0+
- **Frontend**: React.js
- **Database**: SQL Server Express with Entity Framework Core
- **Architecture**: CQRS Pattern with Mediator

## Project Structure

```
CQRS-Pattern/
├── backend/
│   ├── CQRSPattern.API/           # Main API project
│   ├── CQRSPattern.Application/   # Commands & Queries (CQRS)
│   ├── CQRSPattern.Domain/        # Domain entities
│   ├── CQRSPattern.Infrastructure/ # Database & external services
│   └── CQRSPattern.sln            # Solution file
└── frontend/
    └── cqrs-app/                  # React application
```

## Features

- **Command Handler**: Executes commands that modify state
- **Query Handler**: Executes queries that retrieve data
- **Mediator Pattern**: Decouples command/query handlers from their consumers
- **Entity Framework Core**: ORM for database operations
- **Async/Await**: Asynchronous processing throughout
- **REST APIs**: Clean, RESTful endpoints
- **React Components**: Modern UI with hooks

## Getting Started

### Prerequisites
- .NET 6.0 SDK or higher
- Node.js 16+ and npm
- SQL Server Express (LocalDB or installed instance)
- Visual Studio 2022 or VS Code

### Backend Setup

```bash
cd backend
dotnet restore
dotnet ef database update
dotnet run
```

### Frontend Setup

```bash
cd frontend/cqrs-app
npm install
npm start
```

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

## Architecture Overview

### CQRS Pattern
- **Commands**: CreateProductCommand, UpdateProductCommand, DeleteProductCommand
- **Queries**: GetProductsQuery, GetProductByIdQuery
- **Handlers**: Each command/query has its dedicated handler
- **Mediator**: MediatR library handles dispatching to appropriate handlers

## License

MIT

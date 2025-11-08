# Delivery Preference App

A full-stack web application that allows users to manage delivery preferences for their orders.

## Project Overview

This application consists of:
- **Backend**: Node.js/Express API with PostgreSQL database and Prisma ORM
- **Frontend**: React application with Vite, React Router, and Zustand for state management
- **Database**: PostgreSQL 15

## Quick Start

### Prerequisites
- Docker and Docker Compose installed on your system

### Setup and Run

1. Navigate to the project directory

2. Run Docker Compose command to start the project:
```bash
docker-compose up --build
```

This command will:
- Build the backend and frontend Docker images
- Start PostgreSQL database
- Run database migrations
- Seed the database with a test user
- Start the backend API on port 4000
- Start the frontend application on port 3000

3. Access the application at http://localhost:3000

### Test User Credentials

Use these credentials to log in:
- **Email**: test@demo.com
- **Password**: password123

## API Endpoints

### Authentication
- `POST /auth/login` - Authenticate user and receive JWT token
  - Body: `{ "email": "string", "password": "string" }`
  - Response: `{ "token": "string" }`

### User
- `GET /me` - Get current user information (requires authentication)
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ "id": number, "email": "string", "createdAt": "string" }`

### Orders
- `POST /orders` - Create a new order (requires authentication)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "deliveryType": "IN_STORE|DELIVERY|CURBSIDE", "address": "string?", "location": "string?", "datetime": "string?", "storeId": "string?" }`
  - Response: Order object with id

- `GET /orders/:id` - Get order by ID (requires authentication)
  - Headers: `Authorization: Bearer <token>`
  - Response: Order object

- `PUT /orders/:id` - Update order (requires authentication)
  - Headers: `Authorization: Bearer <token>`
  - Body: Same as POST /orders
  - Response: Updated order object

- `GET /ai/suggest-time` - Get AI-suggested delivery time (2 hours from now)
  - Response: `{ "suggested": "ISO 8601 datetime string" }`

## Known Limitations

- JWT secret is hardcoded in docker-compose.yml (should use environment variables in production)
- No password reset functionality
- No email verification
- Suggest-time feature uses simple calculation (current time + 2 hours) rather than actual AI
- No order history view (only current order)
- Frontend CORS is configured only for localhost:3000
- No pagination for orders
- No admin interface

## Potential Improvements

- Implement actual AI/ML model for delivery time suggestions based on historical data
- Add order history page showing all past orders
- Implement password reset via email
- Add email verification for new users
- Add user profile management
- Implement real-time order status updates using WebSockets
- Add admin dashboard for managing orders
- Implement order cancellation functionality
- Add support for multiple delivery addresses per user
- Improve error handling and user feedback
- Add comprehensive test coverage (unit and integration tests)
- Implement rate limiting for API endpoints
- Add logging and monitoring
- Support for multiple languages/internationalization
- Mobile-responsive design improvements

## Development

### Project Structure
```
.
├── backend/
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── middleware/    # Express middleware
│   │   └── utils/         # Utility functions
│   ├── prisma/
│   │   ├── schema.prisma  # Database schema
│   │   └── seed.js        # Database seeding
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/         # React page components
│   │   ├── store/         # Zustand state management
│   │   └── api/           # API client
│   └── Dockerfile
└── docker-compose.yml
```

### Stopping the Application
```bash
docker-compose down
```

To remove volumes (database data):
```bash
docker-compose down -v
```

# Sweet Shop Management System

A full-stack application for managing a sweet shop's inventory and orders. Built with TypeScript, Express.js, and React.

## Project Structure

```
├── backend/                 # Backend Express.js application
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── types/         # TypeScript type definitions
│   ├── __tests__/         # Test files
│   └── package.json       # Backend dependencies
├── frontend/               # Frontend React application
│   ├── src/
│   │   ├── api/           # API integration
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   └── assets/        # Static assets
│   └── package.json       # Frontend dependencies
└── package.json           # Root package.json for workspaces
```

## Features

- User Authentication (JWT-based)
- Sweet Shop Item Management
- Admin Controls
- Protected Routes
- TypeScript Support

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- TypeScript

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
PORT=3000
JWT_SECRET=your_jwt_secret_here  # Required for authentication
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/chaithraborkar/sweetshop.git
   cd sweetshop
   ```

2. Install dependencies:
   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

## Running the Application

1. Start the backend server:
   ```bash
   # From the root directory
   npm run start:backend
   ```

2. Start the frontend development server:
   ```bash
   # From the root directory
   npm run start:frontend
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/profile` - Get user profile (protected)

### Sweets Management
- `GET /api/sweets` - Get all sweets
- `POST /api/sweets` - Add new sweet (admin only)
- `PUT /api/sweets/:id` - Update sweet (admin only)
- `DELETE /api/sweets/:id` - Delete sweet (admin only)

## Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## Technology Stack

### Backend
- Express.js
- TypeScript
- JWT Authentication
- Jest for testing

### Frontend
- React
- TypeScript
- React Router
- Modern CSS

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.
��

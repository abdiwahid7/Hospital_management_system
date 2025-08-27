# Hospital Management System

A full-stack hospital management system built with React, Node.js, Express, and MongoDB.

## Features

- **Role-based Authentication**: Admin, Doctor, Nurse, Patient, Reception, Cashier, Chemist
- **Patient Management**: Complete patient records and history
- **Appointment Scheduling**: Book and manage appointments
- **Medical Records**: Digital medical records and prescriptions
- **Billing System**: Invoice generation and payment tracking
- **Medication Management**: Inventory and prescription tracking
- **Dashboard Analytics**: Role-specific dashboards with insights

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Helmet** for security
- **CORS** for cross-origin requests

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Router** for navigation
- **Lucide React** for icons

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hospital-management
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   - Local: `mongod`
   - Or use MongoDB Atlas cloud database

5. **Run the application**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Demo Accounts

Use the "Create Demo Accounts" button on the login page to generate test accounts:

- **Admin**: admin@hospital.com / admin123
- **Doctor**: doctor@hospital.com / doctor123
- **Patient**: patient@hospital.com / patient123
- **Nurse**: nurse@hospital.com / nurse123

## Project Structure

```
hospital-management/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   └── types/          # TypeScript types
│   └── public/
├── server/                 # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   └── config/            # Configuration files
└── docs/                  # Documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient

### Appointments
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment

## Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** using bcryptjs
- **Rate Limiting** to prevent abuse
- **CORS Configuration** for secure cross-origin requests
- **Input Validation** and sanitization
- **Role-based Access Control** (RBAC)

## Deployment

### Backend (Node.js)
- **Heroku**: Easy deployment with MongoDB Atlas
- **DigitalOcean**: VPS with PM2 process manager
- **AWS EC2**: Scalable cloud deployment

### Frontend (React)
- **Netlify**: Automatic deployment from Git
- **Vercel**: Optimized for React applications
- **AWS S3 + CloudFront**: CDN distribution

### Database
- **MongoDB Atlas**: Managed cloud database
- **Local MongoDB**: For development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
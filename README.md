# Store Rating App

A full-stack web application that allows users to discover stores and submit ratings, with comprehensive role-based functionality for administrators, store owners, and regular users.

![Project Status](https://img.shields.io/badge/Status-In%20Development-yellow)
![Frontend](https://img.shields.io/badge/Frontend-React-blue)
![Backend](https://img.shields.io/badge/Backend-Node.js-green)
![Database](https://img.shields.io/badge/Database-PostgreSQL-blue)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [User Roles](#user-roles)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### For All Users
- **User Authentication** - JWT-based secure login/logout
- **Password Management** - Update passwords with validation
- **Responsive Design** - Works on desktop and mobile devices

### For Normal Users
- **User Registration** - Sign up with name, email, and password
- **Store Discovery** - Browse all registered stores
- **Advanced Search** - Filter stores by name and address
- **Rating System** - Submit and modify ratings (1-5 stars)
- **Personal Dashboard** - View rating history and statistics

### For Store Owners
- **Store Dashboard** - View store performance metrics
- **Rating Analytics** - See detailed rating breakdown
- **Customer Insights** - View customers who rated the store
- **Average Rating Display** - Track overall store performance

### For System Administrators
- **User Management** - Add, view, and manage all users
- **Store Management** - Add and manage store listings
- **System Statistics** - Dashboard with comprehensive metrics
- **Role-Based Access Control** - Manage user permissions
- **Data Filtering** - Advanced filtering on all data tables

## 🛠 Tech Stack

### Frontend
- **React** 18.2.0 - UI library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Development Tools
- **Nodemon** - Development server
- **ESLint** - Code linting
- **Git** - Version control

## 📁 Project Structure

store-rating-app/<br/>
├── frontend/ # React frontend application<br/>
│ ├── public/<br/>
│ ├── src/<br/>
│ │ ├── components/ # Reusable UI components<br/>
│ │ ├── pages/ # Page components<br/>
│ │ ├── store/ # Redux store and slices<br/>
│ │ ├── services/ # API services<br/>
│ │ ├── utils/ # Utility functions<br/>
│ │ └── hooks/ # Custom React hooks<br/>
│ ├── package.json<br/>
│ └── tailwind.config.js<br/>
├── backend/ # Express backend API<br/>
│ ├── src/<br/>
│ │ ├── config/ # Database and app configuration<br/>
│ │ ├── controllers/ # Route controllers<br/>
│ │ ├── models/ # Database models<br/>
│ │ ├── routes/ # API routes<br/>
│ │ ├── middleware/ # Custom middleware<br/>
│ │ └── utils/ # Utility functions<br/>
│ ├── package.json<br/>
│ └── server.js<br/>
├── .gitignore<br/>
└── README.md<br/>


## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16.0.0 or higher)
- **npm** (v7.0.0 or higher)
- **PostgreSQL** (v12.0.0 or higher)
- **Git**

## 🚀 Installation

### 1. Clone the Repository
git clone https://github.com/your-username/store-rating-app.git
cd store-rating-app


### 2. Database Setup
-- Connect to PostgreSQL and create database
CREATE DATABASE store_rating_db;

-- Run the database migrations (schema files should be in backend/sql/)


### 3. Backend Setup
cd backend
npm install

Create .env file
cp .env.example .env

Edit .env with your database credentials

### 4. Frontend Setup
cd ../frontend
npm install

Create .env file
cp .env.example .env

Edit .env with your API URL

## 📖 Usage

### Development Mode

1. **Start the Backend Server**
cd backend
npm run dev

Server runs on http://localhost:5000

2. **Start the Frontend Application**
cd frontend
npm start

Application runs on http://localhost:5173

3. **Access the Application**
- Open your browser and navigate to `http://localhost:5173`
- Register as a new user or use existing credentials

### Production Mode

Build frontend
cd frontend
npm run build

Start backend in production
cd ../backend
npm start


## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration<br/>
- `POST /api/auth/login` - User login<br/>
- `POST /api/auth/logout` - User logout<br/>
- `GET /api/auth/me` - Get current user info<br/>

### User Management (Admin only)
- `GET /api/users` - Get all users<br/>
- `POST /api/users` - Create new user<br/>
- `GET /api/users/dashboard/stats` - Get user statistics<br/>

### Store Management
- `GET /api/stores` - Get all stores<br/>
- `POST /api/stores` - Create new store (Admin only)<br/>

### Rating System
- `POST /api/ratings` - Submit a rating<br/>
- `GET /api/ratings/my-ratings` - Get user's ratings<br/>

## 👥 User Roles

### Normal User
- Register and manage account<br/>
- Browse and search stores<br/>
- Submit and modify ratings<br/>
- View personal dashboard<br/>

### Store Owner
- View store performance dashboard<br/>
- See customer ratings and feedback<br/>
- Track rating analytics<br/>

### System Administrator
- Full system access<br/>
- Manage users and stores<br/>
- View comprehensive statistics<br/>
- System-wide data management<br/>

## 🔒 Environment Variables

### Backend (.env)
Database Configuration<br/>
DB_HOST=localhost<br/>
DB_PORT=5432<br/>
DB_NAME=store_rating_db<br/>
DB_USER=postgres<br/>
DB_PASSWORD=your_password<br/>

JWT Configuration<br/>
JWT_SECRET=your_jwt_secret_key<br/>

Server Configuration<br/>
PORT=5000<br/>
NODE_ENV=development<br/>

CORS Configuration<br/>
CORS_ORIGIN=http://localhost:5173<br/>


### Frontend (.env)
VITE_API_URL=http://localhost:5000/api


## 🤝 Contributing

1. Fork the repository<br/>
2. Create your feature branch (`git checkout -b feature/amazing-feature`)<br/>
3. Commit your changes (`git commit -m 'Add some amazing feature'`)<br/>
4. Push to the branch (`git push origin feature/amazing-feature`)<br/>
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

If you have any questions or need help, please:<br/>
- Open an issue on GitHub<br/>
- Contact the development team<br/>
- Check the documentation in the `/docs` folder<br/>

---

**Built with ❤️ by Rahul Chauhan**
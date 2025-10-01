# Scalable Web App with Authentication & Dashboard

A full-stack web application built with React (frontend) and Node.js/Express (backend) featuring user authentication, task management, and a responsive dashboard.

## Features

### Frontend
- **React.js** with TypeScript
- **TailwindCSS** for responsive design
- Form validation with **Zod** and **React Hook Form**
- Protected routes with authentication
- Dashboard with user profile and task CRUD operations
- Search and filter functionality for tasks

### Backend
- **Node.js/Express** with TypeScript
- **MongoDB** database with Mongoose
- JWT-based authentication with **bcrypt** password hashing
- RESTful API for user management and tasks
- Swagger API documentation
- Error handling and validation

### Security
- Password hashing with bcrypt
- JWT authentication middleware
- Input validation on client and server
- CORS enabled

## Tech Stack

### Frontend
- React 19
- TypeScript
- TailwindCSS
- React Router DOM
- Axios
- React Hook Form
- Zod
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB with Mongoose
- JWT
- bcrypt
- Swagger

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project-0
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   
   - Create a `.env` file in the backend directory:
     ```
     PORT=3000
     MONGO_URI=mongodb://localhost:27017/taskdb
     JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
     ```
   
   - Start MongoDB service
   - Start the backend:
     ```bash
     npm run dev
     ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - API Documentation: http://localhost:3000/api-docs

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get user's tasks (with pagination, search, filter)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Project Structure

```
project-0/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── pages/
    │   ├── utils/
    │   └── App.tsx
    └── package.json
```

## Scaling Considerations

### Frontend Scaling
1. **State Management**: For larger applications, consider Redux Toolkit or Zustand for complex state management
2. **Component Library**: Implement a design system with reusable components
3. **Code Splitting**: Use React.lazy() and Suspense for route-based code splitting
4. **API Layer**: Implement a more robust API client with request/response interceptors, retry logic, and caching
5. **Testing**: Add comprehensive unit and integration tests with Jest and React Testing Library

### Backend Scaling
1. **Database**: Consider connection pooling and database indexing for performance
2. **Caching**: Implement Redis for session storage and API response caching
3. **Rate Limiting**: Add rate limiting middleware to prevent abuse
4. **Logging**: Implement structured logging with Winston or similar
5. **Environment**: Use environment-specific configurations and containerization with Docker
6. **Microservices**: Split into microservices (auth, tasks, notifications) as the app grows

### Infrastructure Scaling
1. **Load Balancing**: Use nginx or cloud load balancers
2. **CDN**: Serve static assets via CDN
3. **Database Replication**: Implement read replicas for read-heavy operations
4. **Monitoring**: Add application monitoring with tools like PM2, New Relic, or DataDog
5. **CI/CD**: Implement automated testing and deployment pipelines

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC
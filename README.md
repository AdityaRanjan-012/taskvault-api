# TaskVault

TaskVault is a scalable, full-stack web application with role-based access control, designed to help users efficiently manage their tasks.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT) + bcryptjs
- **Frontend:** React.js, Vite, Axios, React Router DOM
- **API Docs:** Swagger UI

## Project Structure
- `backend/` - Node.js REST API
- `frontend/` - React frontend applicaton

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on `localhost:27017`

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints Table

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | No | Register a new user |
| POST | `/api/v1/auth/login` | No | Login and get JWT token |
| GET | `/api/v1/tasks` | Yes | Get logged-in user's tasks |
| POST | `/api/v1/tasks` | Yes | Create a new task |
| GET | `/api/v1/tasks/:id` | Yes | Get a specific task |
| PUT | `/api/v1/tasks/:id` | Yes | Update a task |
| DELETE| `/api/v1/tasks/:id` | Yes | Delete a task |
| GET | `/api/v1/admin/users` | Yes (Admin) | List all users |
| GET | `/api/v1/admin/tasks` | Yes (Admin) | List all tasks |
| DELETE| `/api/v1/admin/users/:id` | Yes (Admin) | Delete a user |

## Scalability Note

Deploying for massive scale can be done iteratively:
1. **Microservices Migration Path:** The API currently uses modular routers and controllers. The `auth` modules can be split into a separate Auth Service validating tokens, while `tasks` and `users` become resource servers. 
2. **Redis Caching:** Introduce Redis to cache frequent read-heavy endpoints like `GET /api/v1/tasks` to reduce MongoDB load. A Redis session blacklist could also be used to invalidate JWT tokens upon logout instantly.
3. **Horizontal Scaling:** Because JWT tokens are stateless, you can easily load balance the Express app across multiple Node instances using PM2 or an Nginx Load Balancer without worrying about sticky sessions.
4. **Docker Containerization:** Add a `docker-compose.yml` that boots MongoDB, a Redis instance, the Backend server container, and the compiled Vite Frontend container simultaneously.

# TaskFlow Manager - Running & Testing Guide

## ✅ Current Status
- **Backend**: Listening on port 5000
- **Frontend**: Running on port 3000  
- **Database**: MongoDB not configured (optional for quick testing)

## 🚀 Quick Start - Access the Application

1. **Open browser**: http://localhost:3000
2. **Default login credentials** (seeded test account):
   - Email: `assessor@taskflow.dev`
   - Password: `Test@12345`
3. **Or register** a new account at the `/register` page

## ⚠️ MongoDB Setup (For Persistence)

Currently, operations that require database access will fail because MongoDB isn't running.

### Option 1: Local MongoDB (Windows)
```bash
# Install MongoDB Community Server from: https://www.mongodb.com/try/download/community
# After installation, start MongoDB:
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

### Option 2: MongoDB Atlas (Cloud - Recommended for Production)
1. Create free account at: https://www.mongodb.com/cloud/atlas
2. Create a cluster and get connection string
3. Update `backend/.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager
   ```
4. Restart backend

## 📝 Testing Features

### Authentication Flow
- ✅ Login page with test credentials button (dev only)
- ✅ Register new user
- ✅ Logout
- ✅ Protected routes redirect to login

### Task Management (requires MongoDB)
- Create tasks
- View tasks with pagination
- Filter by status (pending, in-progress, completed)
- Search tasks
- Edit tasks
- Delete tasks

## 🔧 Environment Files

### Backend `.backend/.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=super_secret_jwt_key_change_in_production_12345
AES_SECRET_KEY=32charslongaeskeymustbesecure32
NODE_ENV=development
CLIENT_URL=http://localhost:3000
TEST_USER_EMAIL=assessor@taskflow.dev
TEST_USER_PASSWORD=Test@12345
```

### Frontend (Environment Variable)
- `NEXT_PUBLIC_API_URL=http://localhost:5000` (set automatically for localhost)

## 📦 API Endpoints

### Health Check
```
GET http://localhost:5000/api/auth/me
```

### Authentication
```
POST http://localhost:5000/api/auth/register
POST http://localhost:5000/api/auth/login
POST http://localhost:5000/api/auth/logout
GET http://localhost:5000/api/auth/me
```

### Tasks (Requires Authentication)
```
POST http://localhost:5000/api/tasks
GET http://localhost:5000/api/tasks?page=1&limit=10&status=pending&search=test
GET http://localhost:5000/api/tasks/:id
PUT http://localhost:5000/api/tasks/:id
DELETE http://localhost:5000/api/tasks/:id
```

## 🔑 Security Features Implemented

✅ JWT authentication with HTTP-only cookies
✅ Secure cookie flags (HttpOnly, Secure in production, SameSite=strict)
✅ bcrypt password hashing
✅ AES-256 encryption for sensitive payloads
✅ Input validation with Joi
✅ CORS protection
✅ Helmet.js for security headers
✅ Request/response error handling

## 🛑 Stopping the Services

Backend: Press `Ctrl+C` in the backend terminal
Frontend: Press `Ctrl+C` in the frontend terminal

## ✨ Next Steps

1. **Set up MongoDB** for full functionality
2. **Test login** with default credentials
3. **Try creating tasks** (after MongoDB is set up)
4. **Deploy to production** following deployment guide in README.md

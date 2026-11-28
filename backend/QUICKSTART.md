# 🚀 Quick Start Guide

Get Practical 5 API running in 5 minutes!

---

## 📋 Prerequisites

- Node.js installed
- MongoDB running (local or Atlas)
- Postman (for testing)

---

## 🎯 5-Minute Setup

### Step 1: Navigate to project (30 seconds)
```bash
cd d:\student-portfolio\task-management-mongodb
```

### Step 2: Install dependencies (1 minute)
```bash
npm install
```

### Step 3: Start MongoDB (1 minute)

**Option A: Local MongoDB**
```bash
# Open new PowerShell window
mongod
```

**Option B: MongoDB Compass (GUI)**
- Download: https://www.mongodb.com/products/compass
- Launch and verify it says "Connected"

### Step 4: Start server (1 minute)
```bash
npm run dev
```

**Expected output:**
```
✅ MongoDB Connected Successfully
📍 Database: mongodb://localhost:27017/task-management

🚀 Task Management API (MongoDB)
📝 Practical 5 - Backend

🌐 Server: http://localhost:3000
```

### Step 5: Test it works (1 minute)

**Option A: Using curl (PowerShell)**
```bash
curl http://localhost:3000/health
```

**Option B: Using Postman**
- Open Postman
- New request: `GET http://localhost:3000/health`
- Click Send
- Should see: `"database": "connected"`

---

## ✅ First Requests

### 1. Create a task
```bash
curl -X POST http://localhost:3000/tasks `
  -H "Content-Type: application/json" `
  -d '{"title": "Learn MongoDB", "description": "Master queries"}'
```

### 2. Get all tasks
```bash
curl http://localhost:3000/tasks
```

### 3. Get single task
```bash
# Replace TASK_ID with the _id from step 1
curl http://localhost:3000/tasks/TASK_ID
```

---

## 📖 Full Documentation

- **[README.md](./README.md)** - Complete guide
- **[ENDPOINTS.md](./ENDPOINTS.md)** - All 5 endpoints explained
- **[POSTMAN_TESTING_GUIDE.md](./POSTMAN_TESTING_GUIDE.md)** - 18 test cases
- **[MATURITY.md](./MATURITY.md)** - Richardson Maturity Model

---

## 🎯 Next Steps

1. ✅ Server running? See [README.md](./README.md)
2. ✅ Ready to test? See [POSTMAN_TESTING_GUIDE.md](./POSTMAN_TESTING_GUIDE.md)
3. ✅ Want to understand endpoints? See [ENDPOINTS.md](./ENDPOINTS.md)
4. ✅ Check API maturity level? See [MATURITY.md](./MATURITY.md)

---

## 🆘 Troubleshooting

### ❌ "MongoDB connection error"
```bash
# Make sure MongoDB is running
mongod
```

### ❌ "Cannot find module 'express'"
```bash
npm install
```

### ❌ "Port 3000 already in use"
```bash
# Kill process or change PORT in .env
```

### ❌ "Invalid ObjectId"
Make sure you're using actual _id from database responses

---

**Done!** 🎉 API is ready. Start testing!

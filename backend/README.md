# 📚 Practical 5: Task Management API with MongoDB

**CHARUSAT University | AIML 3rd Year | Backend Development**

A complete RESTful API built with **Express.js**, **Mongoose**, and **MongoDB** that demonstrates CRUD operations, schema validation, HATEOAS, and proper error handling.

---

## 🎯 Practical Objectives

This assignment extends **Practical 4** by replacing in-memory storage with persistent MongoDB database:

- ✅ Connect Express backend to MongoDB using Mongoose ODM
- ✅ Define Task schema with validation (title, description, completed, timestamps)
- ✅ Implement all CRUD operations using Mongoose model methods
- ✅ Replace in-memory array with real database operations
- ✅ Test all endpoints using Postman
- ✅ Return structured JSON validation errors (not raw Mongoose errors)

---

## 📋 Problem Statement

**From Assignment Brief:**

> Extend the Task Management backend from Practical 4 by connecting MongoDB using Mongoose.
> - Define a Task schema with at least 4 fields: title (String, required), description (String), completed (Boolean, default false), createdAt (Date, default Date.now)
> - Replace the in-memory array from Practical 4 with real Mongoose model operations
> - Test all CRUD operations against the live database using Postman
> - Ensure validation errors are returned as structured JSON, not raw Mongoose error objects

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Client (Postman/Frontend)             │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│              Express.js REST API Server                  │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Middleware Stack                                 │   │
│  │ • CORS (Allow frontend requests)                 │   │
│  │ • Body Parser (Parse JSON)                       │   │
│  │ • Request Logger (Log all requests)              │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Route Handlers                                   │   │
│  │ • GET /tasks              → List all tasks        │   │
│  │ • GET /tasks/:id          → Get single task      │   │
│  │ • POST /tasks             → Create new task      │   │
│  │ • PUT /tasks/:id          → Update task          │   │
│  │ • DELETE /tasks/:id       → Delete task          │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Error Handlers                                   │   │
│  │ • Global error handler                           │   │
│  │ • 404 not found handler                          │   │
│  │ • Validation error formatter                     │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│              Mongoose ODM Layer                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Task Model with Schema                           │   │
│  │ • title (String, required, max 500)              │   │
│  │ • description (String, optional, max 2000)       │   │
│  │ • completed (Boolean, default false)             │   │
│  │ • createdAt (Date, immutable)                    │   │
│  │ • updatedAt (Date, auto-updated)                 │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Schema Features                                  │   │
│  │ • Validation (required, minlength, maxlength)    │   │
│  │ • Type coercion                                  │   │
│  │ • Pre-save middleware (updatedAt)                │   │
│  │ • Error handling                                 │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│            MongoDB Database (Local)                      │
│  Database: task-management                              │
│  Collection: tasks                                      │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Sample Document:                                 │   │
│  │ {                                                │   │
│  │   "_id": ObjectId("..."),                        │   │
│  │   "title": "Learn MongoDB",                      │   │
│  │   "description": "Master queries",               │   │
│  │   "completed": false,                            │   │
│  │   "createdAt": ISODate("2026-07-27"),           │   │
│  │   "updatedAt": ISODate("2026-07-27"),           │   │
│  │   "__v": 0                                       │   │
│  │ }                                                │   │
│  └──────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 File Structure

```
portfolio/ (monorepo root)
├── src/                               # Frontend (React + Vite)
├── public/                            # Static frontend assets
├── package.json                       # Root frontend config
│
├── backend/                           # Express API
│   ├── server.js                      # Main Express app + all CRUD routes
│   ├── ai.js                          # AI integration
│   ├── cache.js                       # Caching layer
│   ├── events.js                      # Event-driven architecture
│   ├── models/
│   │   ├── Task.js                    # Mongoose Task schema
│   │   └── User.js                    # Mongoose User schema
│   ├── middleware/
│   │   └── auth.js                    # JWT authentication middleware
│   ├── __tests__/                     # Jest test suite
│   ├── .env                           # Environment variables (MongoDB URI, PORT, JWT_SECRET)
│   ├── .gitignore                     # Exclude node_modules, .env from git
│   ├── package.json                   # Backend dependencies
│   ├── package-lock.json              # Locked dependency versions
│   │
│   ├── Documentation/
│   ├── README.md                      # Backend guide
│   ├── ENDPOINTS.md                   # Detailed API endpoints
│   ├── POSTMAN_TESTING_GUIDE.md       # Test cases
│   └── MATURITY.md                    # Richardson Maturity Model
│
├── .github/
│   └── workflows/
│       └── ci.yml                     # Unified CI/CD (backend tests + frontend build)
│
└── README.md                          # Monorepo root guide
```

---

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (v14+)
   ```bash
   node --version
   ```

2. **MongoDB** (Local installation or Atlas cloud)
   - Local: Download from https://www.mongodb.com/try/download/community
   - Cloud: Use MongoDB Atlas (https://www.mongodb.com/cloud/atlas)

3. **Postman** (for API testing)
   - Download from https://www.postman.com/downloads/

### Installation

1. **Navigate to backend directory** (from monorepo root)
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** (already done)
   ```
   MONGODB_URI=mongodb://localhost:27017/task-management
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your-secret-key-12345
   OPENAI_API_KEY=sk-your-api-key-here
   ```

4. **Start MongoDB** (if local)
   ```bash
   # Windows
   mongod
   
   # Or use MongoDB Compass for GUI
   ```

5. **Start server**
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

---

## 🔌 API Endpoints

### Summary

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | `/tasks` | Get all tasks (sorted by date) | 200 |
| GET | `/tasks/:id` | Get single task by ID | 200/404 |
| POST | `/tasks` | Create new task | 201/400 |
| PUT | `/tasks/:id` | Update task | 200/400/404 |
| DELETE | `/tasks/:id` | Delete task | 200/404 |
| GET | `/health` | Server health check | 200 |

### Detailed Documentation

See **[ENDPOINTS.md](./ENDPOINTS.md)** for:
- Complete request/response examples for each endpoint
- HATEOAS link structure
- Validation error examples
- Mongoose operations explained

---

## 📊 Database Schema

### Task Collection

```javascript
{
  // Unique identifier (auto-generated by MongoDB)
  _id: ObjectId,

  // REQUIRED: Task title
  title: {
    type: String,
    required: true,
    minlength: 1,
    maxlength: 500,
    trim: true
  },

  // OPTIONAL: Detailed description
  description: {
    type: String,
    default: "",
    maxlength: 2000,
    trim: true
  },

  // Completion status
  completed: {
    type: Boolean,
    default: false
  },

  // Auto-set: When created (immutable after creation)
  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  },

  // Auto-managed: When last updated
  updatedAt: {
    type: Date,
    default: Date.now
  },

  // Version field (managed by Mongoose)
  __v: Number
}
```

### Validation Rules

- **title**: Required, 1-500 characters
- **description**: Optional, max 2000 characters
- **completed**: Optional, defaults to false
- **createdAt**: Auto-set on creation, never changes
- **updatedAt**: Auto-set on creation, updates on every save

---

## 🧪 Testing

### Quick Test

```bash
# Terminal 1: Start server
npm run dev

# Terminal 2: Test endpoint
curl http://localhost:3000/health
```

**Expected response:**
```json
{
  "success": true,
  "status": "Server is running",
  "database": "connected",
  "timestamp": "2026-07-27T10:00:00.000Z"
}
```

### Complete Testing with Postman

Follow the **[POSTMAN_TESTING_GUIDE.md](./POSTMAN_TESTING_GUIDE.md)** which includes:

- 18 comprehensive test cases
- Valid and invalid request examples
- Expected responses for each scenario
- Validation error demonstrations
- HATEOAS link verification

**Key test scenarios:**
1. ✅ Health check
2. ✅ Create task (valid)
3. ❌ Create task (missing title)
4. ✅ Get all tasks
5. ✅ Get single task
6. ❌ Get non-existent task (404)
7. ✅ Update task
8. ✅ Delete task
9. ❌ Delete non-existent task (404)

---

## 🔑 Key Features

### 1. **Mongoose Schema Validation**
```javascript
// Automatic validation on save
const task = new Task({ title: "" });
await task.save(); // Returns: "Title cannot be empty"
```

### 2. **HATEOAS Links**
Every response includes `_links` for discoverability:
```json
{
  "data": { ... },
  "_links": {
    "self": { "href": "/tasks/123", "method": "GET" },
    "all": { "href": "/tasks", "method": "GET" },
    "update": { "href": "/tasks/123", "method": "PUT" },
    "delete": { "href": "/tasks/123", "method": "DELETE" }
  }
}
```

### 3. **Structured Error Responses**
```json
{
  "success": false,
  "error": "Validation failed",
  "validationErrors": {
    "title": "Title is required"
  }
}
```

### 4. **Request Logging**
All requests logged with timestamp:
```
[2026-07-27T10:05:30.123Z] GET /tasks
[2026-07-27T10:05:35.456Z] POST /tasks
[2026-07-27T10:05:40.789Z] DELETE /tasks/123
```

### 5. **Automatic Timestamps**
- `createdAt`: Set once on creation, never changes
- `updatedAt`: Updated automatically on every save

---

## 📈 Comparison: Practical 4 vs Practical 5

| Feature | Practical 4 | Practical 5 |
|---------|------------|------------|
| **Data Storage** | In-memory array | MongoDB database |
| **Persistence** | Lost on restart | Persists permanently |
| **ID Type** | Number (1, 2, 3) | MongoDB ObjectId |
| **Schema** | None | Mongoose schema with validation |
| **Validation** | Manual if statements | Automatic schema validation |
| **Timestamps** | Manual Date.now() | Auto-managed by Mongoose |
| **Error Handling** | Basic string errors | Structured JSON errors |
| **Scalability** | Single process | Multiple instances with shared DB |
| **Real-world Use** | Learning only | Production-ready |

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 14+ | JavaScript runtime |
| Express.js | 4.18+ | Web framework |
| MongoDB | 4.0+ | NoSQL database |
| Mongoose | 7.0+ | MongoDB ODM (Object Data Modeling) |
| CORS | 2.8+ | Cross-Origin Resource Sharing |
| dotenv | 16.0+ | Environment variable management |
| Nodemon | 3.0+ | Auto-restart on file changes |

---

## 📝 Middleware Pipeline

```
Request comes in
    ↓
[CORS Middleware] ← Handle cross-origin requests
    ↓
[Body Parser] ← Parse JSON body
    ↓
[Request Logger] ← Log method, URL, timestamp
    ↓
[Route Handlers] ← Process request
    ├─ GET /tasks
    ├─ GET /tasks/:id
    ├─ POST /tasks (with validation)
    ├─ PUT /tasks/:id (with validation)
    ├─ DELETE /tasks/:id
    └─ GET /health
    ↓
[404 Handler] ← No route matched
    ↓
[Global Error Handler] ← Catch all errors
    ↓
Response sent back
```

---

## 🔗 HATEOAS (Level 3 REST)

This API implements **HATEOAS** (Hypermedia As The Engine Of Application State), which is the highest level in the Richardson Maturity Model.

### Benefits:
- **Discoverability**: Clients discover available actions through `_links`
- **Loose Coupling**: No hardcoded URLs in frontend
- **Self-Documenting**: API tells client what's possible next
- **Resilience**: Server can change URLs without breaking clients

### Example:
```json
GET /tasks/123
Response:
{
  "data": { "title": "Learn MongoDB", ... },
  "_links": {
    "self": { "href": "/tasks/123", "method": "GET" },
    "all": { "href": "/tasks", "method": "GET" },
    "update": { "href": "/tasks/123", "method": "PUT" },
    "delete": { "href": "/tasks/123", "method": "DELETE" },
    "markComplete": { 
      "href": "/tasks/123", 
      "method": "PUT",
      "body": { "completed": true }
    }
  }
}
```

Client doesn't need to know URLs - they're provided by the API!

---

## 🚨 Error Handling

### Status Codes

- **200 OK** - Successful GET, PUT, DELETE
- **201 Created** - Successful POST
- **400 Bad Request** - Validation failed or invalid ObjectId
- **404 Not Found** - Task doesn't exist
- **500 Internal Server Error** - Server error (shouldn't happen if code is correct)

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "details": "Optional detailed message",
  "validationErrors": { "field": "error message" }
}
```

### Example: Validation Error

```json
POST /tasks
Body: { "description": "No title" }

Response (400):
{
  "success": false,
  "error": "Validation failed",
  "validationErrors": {
    "title": "Title is required"
  }
}
```

---

## 🐛 Troubleshooting

### Problem: "MongoDB Connection Error"

**Solution:**
```bash
# Check if MongoDB is running
# Windows: mongod should be running in another terminal
# Or use MongoDB Compass

# Or use MongoDB Atlas:
# Update .env:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management
```

### Problem: "Cannot find module 'mongoose'"

**Solution:**
```bash
npm install
```

### Problem: "Port 3000 already in use"

**Solution:**
```bash
# Change PORT in .env
PORT=3001

# Or kill the process using port 3000
# Windows: netstat -ano | findstr :3000
```

### Problem: "ObjectId validation error"

**Solution:**
Make sure you're using valid MongoDB ObjectId format from the database (copied from response)

---

## 📚 Learning Outcomes

After completing this practical, you should understand:

1. ✅ How to connect Node.js to MongoDB using Mongoose
2. ✅ How to define and validate schemas
3. ✅ How to perform CRUD operations with a real database
4. ✅ How to handle validation errors properly
5. ✅ How HATEOAS improves API usability
6. ✅ How middleware processes requests
7. ✅ How to structure a production-ready backend
8. ✅ Difference between in-memory storage and persistent databases

---

## 📖 Further Reading

- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Official Guide](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [HATEOAS / Richardson Maturity Model](https://restfulapi.net/richardson-maturity-model/)

---

## 📋 Submission Checklist

- [ ] Code runs without errors (`npm run dev` works)
- [ ] MongoDB connection successful
- [ ] All 5 CRUD endpoints implemented
- [ ] Schema validation working (title required)
- [ ] HATEOAS links in all responses
- [ ] All 18 Postman tests passing
- [ ] Error handling returns structured JSON
- [ ] No raw Mongoose errors in responses
- [ ] Server logs requests with timestamps
- [ ] 404 handler for invalid routes
- [ ] README.md complete
- [ ] Documentation files included

---

## 👤 Author

**Vraj Sutariya**  
AIML 3rd Year | CHARUSAT University

**Practical Details:**
- Assignment: Practical 5 - MongoDB Integration
- Subject: Backend Development
- Date: July 2026
- Status: ✅ Complete

---

**Ready for submission!** 🚀

For any questions or issues, refer to:
- **[ENDPOINTS.md](./ENDPOINTS.md)** - API documentation
- **[POSTMAN_TESTING_GUIDE.md](./POSTMAN_TESTING_GUIDE.md)** - Testing guide
- **[MATURITY.md](./MATURITY.md)** - Richardson Maturity Model evaluation

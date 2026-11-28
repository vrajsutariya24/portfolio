# 🧪 Practical 5: Complete Postman Testing Guide

## 📋 Prerequisites

1. **MongoDB Running**
   - Make sure MongoDB is running on `localhost:27017`
   - Or update `.env` with your MongoDB connection string

2. **Server Running**
   ```bash
   cd d:\student-portfolio\task-management-mongodb
   npm run dev
   ```
   Expected: `✅ Server running on http://localhost:3000`

3. **Postman Installed**
   - Download from: https://www.postman.com/downloads/
   - Or use web version: https://web.postman.co

---

## 🎯 Test Cases (in order)

### **TEST 1: Health Check** ✅

**Purpose:** Verify server and database are running

**Request:**
```
GET http://localhost:3000/health
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "status": "Server is running",
  "database": "connected",
  "timestamp": "2026-07-27T10:00:00.000Z"
}
```

---

### **TEST 2: Get All Tasks (Empty)** ✅

**Purpose:** Verify API can return empty task list

**Request:**
```
GET http://localhost:3000/tasks
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 0,
  "data": [],
  "_links": {
    "self": { "href": "/tasks", "method": "GET" },
    "create": { "href": "/tasks", "method": "POST" }
  }
}
```

**What to check:**
- ✅ Status is 200
- ✅ `count` is 0
- ✅ `data` array is empty
- ✅ `_links` object exists (HATEOAS)

---

### **TEST 3: Create Task (Valid)** ✅

**Purpose:** Create first task with all fields

**Request:**
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Learn MongoDB",
  "description": "Master MongoDB queries, aggregations, and indexes",
  "completed": false
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "670f1a2c3b4d5e6f7g8h9i0j",
    "title": "Learn MongoDB",
    "description": "Master MongoDB queries, aggregations, and indexes",
    "completed": false,
    "createdAt": "2026-07-27T10:05:00.000Z",
    "updatedAt": "2026-07-27T10:05:00.000Z",
    "_links": {
      "self": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "GET" },
      "all": { "href": "/tasks", "method": "GET" },
      "update": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "PUT" },
      "delete": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "DELETE" },
      "markComplete": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "PUT" }
    }
  }
}
```

**What to check:**
- ✅ Status is 201 (Created, not 200)
- ✅ Response includes `_id` (MongoDB ObjectId)
- ✅ `completed` defaults to false
- ✅ `createdAt` and `updatedAt` are auto-set
- ✅ `_links` present (HATEOAS)
- ✅ Message: "Task created successfully"

**⚠️ SAVE THE _id FOR NEXT TESTS**
- Copy the `_id` value, you'll need it for GET /tasks/:id, PUT, DELETE

---

### **TEST 4: Create Task (Minimal Fields)**

**Purpose:** Test that description is optional

**Request:**
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Build REST API"
}
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "670f1b3d4c5e6f7g8h9i0j1k",
    "title": "Build REST API",
    "description": "",
    "completed": false,
    "createdAt": "2026-07-27T10:10:00.000Z",
    "updatedAt": "2026-07-27T10:10:00.000Z",
    "_links": { ... }
  }
}
```

**What to check:**
- ✅ Status is 201
- ✅ `description` defaults to empty string
- ✅ `completed` defaults to false
- ✅ Still works without description

---

### **TEST 5: Create Task (INVALID - Missing Title)** ❌

**Purpose:** Test validation - title is required

**Request:**
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "description": "This will fail - no title provided"
}
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation failed",
  "validationErrors": {
    "title": "Title is required"
  },
  "details": "Please check the required fields and try again"
}
```

**What to check:**
- ✅ Status is 400 (Bad Request, not 201)
- ✅ `success` is false
- ✅ Clear error message: "Title is required"
- ✅ NOT a raw Mongoose error (it's formatted JSON)

---

### **TEST 6: Create Task (INVALID - Empty Title)** ❌

**Purpose:** Test validation - title cannot be empty string

**Request:**
```
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": ""
}
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation failed",
  "validationErrors": {
    "title": "Title cannot be empty"
  },
  "details": "Please check the required fields and try again"
}
```

**What to check:**
- ✅ Status is 400
- ✅ Error message: "Title cannot be empty"

---

### **TEST 7: Get All Tasks** ✅

**Purpose:** Verify all created tasks are returned

**Request:**
```
GET http://localhost:3000/tasks
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "670f1b3d4c5e6f7g8h9i0j1k",
      "title": "Build REST API",
      "description": "",
      "completed": false,
      "createdAt": "2026-07-27T10:10:00.000Z",
      "updatedAt": "2026-07-27T10:10:00.000Z",
      "_links": { ... }
    },
    {
      "_id": "670f1a2c3b4d5e6f7g8h9i0j",
      "title": "Learn MongoDB",
      "description": "Master MongoDB queries...",
      "completed": false,
      "createdAt": "2026-07-27T10:05:00.000Z",
      "updatedAt": "2026-07-27T10:05:00.000Z",
      "_links": { ... }
    }
  ],
  "_links": { ... }
}
```

**What to check:**
- ✅ Status is 200
- ✅ `count` is 2
- ✅ Tasks sorted by date (newest first)
- ✅ All tasks have `_links`

---

### **TEST 8: Get Single Task** ✅

**Purpose:** Retrieve one task by ID

**Request:**
```
GET http://localhost:3000/tasks/670f1a2c3b4d5e6f7g8h9i0j
```
*(Replace ID with actual task ID from TEST 3)*

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "670f1a2c3b4d5e6f7g8h9i0j",
    "title": "Learn MongoDB",
    "description": "Master MongoDB queries, aggregations, and indexes",
    "completed": false,
    "createdAt": "2026-07-27T10:05:00.000Z",
    "updatedAt": "2026-07-27T10:05:00.000Z",
    "_links": {
      "self": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "GET" },
      "all": { "href": "/tasks", "method": "GET" },
      "update": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "PUT" },
      "delete": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "DELETE" },
      "markComplete": { "href": "/tasks/670f1a2c3b4d5e6f7g8h9i0j", "method": "PUT" }
    }
  }
}
```

**What to check:**
- ✅ Status is 200
- ✅ Returns correct task
- ✅ Has `_links` for navigation

---

### **TEST 9: Get Single Task (INVALID - Wrong ID)** ❌

**Purpose:** Test 404 when task doesn't exist

**Request:**
```
GET http://localhost:3000/tasks/000000000000000000000000
```

**Expected Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found",
  "details": "No task exists with ID: 000000000000000000000000"
}
```

**What to check:**
- ✅ Status is 404 (Not Found)
- ✅ Clear error message
- ✅ `success` is false

---

### **TEST 10: Get Single Task (INVALID - Bad ID Format)** ❌

**Purpose:** Test validation of MongoDB ObjectId format

**Request:**
```
GET http://localhost:3000/tasks/invalid-id-123
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid task ID format",
  "details": "ID must be a valid MongoDB ObjectId"
}
```

**What to check:**
- ✅ Status is 400 (Bad Request)
- ✅ Clear error: "Invalid task ID format"

---

### **TEST 11: Update Task (Full Update)** ✅

**Purpose:** Update all fields of a task

**Request:**
```
PUT http://localhost:3000/tasks/670f1a2c3b4d5e6f7g8h9i0j
Content-Type: application/json

{
  "title": "Learn MongoDB (Advanced)",
  "description": "Master MongoDB with sharding, replication, and transactions",
  "completed": true
}
```
*(Replace ID with actual task ID)*

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "670f1a2c3b4d5e6f7g8h9i0j",
    "title": "Learn MongoDB (Advanced)",
    "description": "Master MongoDB with sharding, replication, and transactions",
    "completed": true,
    "createdAt": "2026-07-27T10:05:00.000Z",
    "updatedAt": "2026-07-27T10:15:30.000Z",
    "_links": { ... }
  }
}
```

**What to check:**
- ✅ Status is 200
- ✅ All fields updated
- ✅ `updatedAt` timestamp changed (pre-save middleware)
- ✅ `createdAt` unchanged
- ✅ `completed` now true

---

### **TEST 12: Update Task (Partial Update)** ✅

**Purpose:** Update only completed status

**Request:**
```
PUT http://localhost:3000/tasks/670f1b3d4c5e6f7g8h9i0j1k
Content-Type: application/json

{
  "completed": true
}
```
*(Replace ID with other task ID)*

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "670f1b3d4c5e6f7g8h9i0j1k",
    "title": "Build REST API",
    "description": "",
    "completed": true,
    "createdAt": "2026-07-27T10:10:00.000Z",
    "updatedAt": "2026-07-27T10:20:00.000Z",
    "_links": { ... }
  }
}
```

**What to check:**
- ✅ Status is 200
- ✅ Only `completed` changed (title/description unchanged)
- ✅ `updatedAt` changed
- ✅ Partial updates work correctly

---

### **TEST 13: Update Task (INVALID - Missing Title)** ❌

**Purpose:** Test validation during update

**Request:**
```
PUT http://localhost:3000/tasks/670f1a2c3b4d5e6f7g8h9i0j
Content-Type: application/json

{
  "title": ""
}
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Validation failed",
  "validationErrors": {
    "title": "Title cannot be empty"
  },
  "details": "Please check the updated fields and try again"
}
```

**What to check:**
- ✅ Status is 400
- ✅ Validation error for empty title
- ✅ Task not actually updated in database

---

### **TEST 14: Update Task (INVALID - Wrong ID)** ❌

**Purpose:** Test 404 when updating non-existent task

**Request:**
```
PUT http://localhost:3000/tasks/000000000000000000000000
Content-Type: application/json

{
  "completed": true
}
```

**Expected Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found",
  "details": "No task exists with ID: 000000000000000000000000"
}
```

**What to check:**
- ✅ Status is 404
- ✅ Clear error message

---

### **TEST 15: Delete Task** ✅

**Purpose:** Delete a task permanently

**Request:**
```
DELETE http://localhost:3000/tasks/670f1b3d4c5e6f7g8h9i0j1k
```
*(Replace ID with one of the task IDs)*

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {
    "_id": "670f1b3d4c5e6f7g8h9i0j1k",
    "title": "Build REST API",
    "description": "",
    "completed": true,
    "createdAt": "2026-07-27T10:10:00.000Z",
    "updatedAt": "2026-07-27T10:20:00.000Z",
    "_links": { ... }
  },
  "_links": {
    "all": { "href": "/tasks", "method": "GET" },
    "create": { "href": "/tasks", "method": "POST" }
  }
}
```

**What to check:**
- ✅ Status is 200
- ✅ Returns deleted task data
- ✅ `_links` provides next actions (get all, create new)

---

### **TEST 16: Verify Task Deleted**

**Purpose:** Confirm deletion worked

**Request:**
```
GET http://localhost:3000/tasks/670f1b3d4c5e6f7g8h9i0j1k
```

**Expected Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found",
  "details": "No task exists with ID: 670f1b3d4c5e6f7g8h9i0j1k"
}
```

**What to check:**
- ✅ Status is 404
- ✅ Task is permanently gone from database

---

### **TEST 17: Delete Task (INVALID - Wrong ID)** ❌

**Purpose:** Test 404 when deleting non-existent task

**Request:**
```
DELETE http://localhost:3000/tasks/000000000000000000000000
```

**Expected Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Task not found",
  "details": "No task exists with ID: 000000000000000000000000"
}
```

**What to check:**
- ✅ Status is 404
- ✅ Clear error message

---

### **TEST 18: 404 - Invalid Route** ❌

**Purpose:** Test 404 handler for non-existent endpoints

**Request:**
```
GET http://localhost:3000/invalid/route
```

**Expected Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Route not found",
  "details": "GET /invalid/route does not exist",
  "availableRoutes": [
    "GET /tasks",
    "GET /tasks/:id",
    "POST /tasks",
    "PUT /tasks/:id",
    "DELETE /tasks/:id",
    "GET /health"
  ]
}
```

**What to check:**
- ✅ Status is 404
- ✅ Lists available routes
- ✅ Helpful error message

---

## 📊 Test Summary

| Test # | Endpoint | Method | Expected | Pass ✅ |
|--------|----------|--------|----------|---------|
| 1 | /health | GET | 200 | |
| 2 | /tasks | GET | 200 (empty) | |
| 3 | /tasks | POST | 201 (valid) | |
| 4 | /tasks | POST | 201 (minimal) | |
| 5 | /tasks | POST | 400 (no title) | |
| 6 | /tasks | POST | 400 (empty title) | |
| 7 | /tasks | GET | 200 (count=2) | |
| 8 | /tasks/:id | GET | 200 | |
| 9 | /tasks/:id | GET | 404 (wrong id) | |
| 10 | /tasks/:id | GET | 400 (bad format) | |
| 11 | /tasks/:id | PUT | 200 (full) | |
| 12 | /tasks/:id | PUT | 200 (partial) | |
| 13 | /tasks/:id | PUT | 400 (invalid) | |
| 14 | /tasks/:id | PUT | 404 (wrong id) | |
| 15 | /tasks/:id | DELETE | 200 | |
| 16 | /tasks/:id | GET | 404 (verify deleted) | |
| 17 | /tasks/:id | DELETE | 404 (wrong id) | |
| 18 | /invalid | GET | 404 (not found) | |

---

## 🎯 Key Testing Points

### ✅ **Status Codes**
- 200 OK - Successful read/update/delete
- 201 Created - Successful create
- 400 Bad Request - Validation errors or bad ID format
- 404 Not Found - Resource doesn't exist
- 500 Internal Server Error - Server error (shouldn't happen if code is correct)

### ✅ **Validation**
- Title is required
- Title cannot be empty
- Description is optional
- Completed defaults to false
- Dates are auto-managed

### ✅ **HATEOAS Links**
- Every response has `_links`
- Links include: self, all, update, delete, markComplete
- Enables client-side discovery

### ✅ **Error Handling**
- Structured JSON errors (not raw Mongoose)
- Clear error messages
- Field-level validation errors
- ObjectId format validation

### ✅ **Mongoose Integration**
- ObjectId validation
- Schema enforcement
- Pre-save middleware (updatedAt)
- Proper timestamps

---

## 🔍 How to Run Tests in Postman

1. **Import Tests** (Optional - create collection manually)
   - Create new Collection: "Practical 5 - MongoDB API"
   - Add folder: "CRUD Tests"

2. **Create Requests**
   - Add each test as a new request
   - Save in the collection

3. **Run Tests**
   - Click "Send" for each request individually
   - OR use "Run Collection" for automated testing

4. **Check Results**
   - Verify response status matches expected
   - Check response JSON structure
   - Verify database changes with GET /tasks

---

## 💡 Pro Tips

1. **Save IDs** - After creating tasks, copy their IDs for use in GET/PUT/DELETE
2. **Check Status Code** - Always verify the HTTP status first
3. **Verify in Database** - After CREATE/UPDATE/DELETE, do GET /tasks to confirm
4. **Test Validation** - Invalid requests should return 400, not crash
5. **Check _links** - Ensure HATEOAS links are present in all responses

---

Done! All 18 test cases documented. Ready to test! 🚀

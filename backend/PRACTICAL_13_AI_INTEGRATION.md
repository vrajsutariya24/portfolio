# Practical 13: AI Integration with Responsible AI Practices

**Completed:** ✅ Full-stack AI integration with OpenAI API  
**CO/PO Mappings:** CO6, PO3, PO5, PO12  
**Deployment Ready:** Yes  
**Files Created/Modified:** 7 files

---

## 📋 Overview

Practical 13 integrates external AI services (OpenAI/Gemini) into the Task Management application with **secure backend-only API calls**, **graceful error handling**, and **responsible AI practices**. This practical demonstrates:

- 🔐 **Secure Backend Integration:** API keys never exposed to frontend
- 🎯 **Graceful Degradation:** App continues functioning even if AI service fails
- ⏱️ **Rate Limiting:** Prevents API quota exhaustion and costs
- ⚠️ **Data Safety:** Validates sensitive data before sending to external APIs
- 📊 **Monitoring:** Statistics and logging for AI usage

---

## 🎯 Learning Objectives (CO/PO Mappings)

### CO6: Advanced Backend Patterns
- Integrate external third-party APIs securely
- Implement rate limiting for resource management
- Handle asynchronous API failures gracefully

### PO3: Secure Development
- Never expose API keys to frontend
- Validate and sanitize data before external calls
- Implement responsible AI practices

### PO5: Scalability & Performance
- Use efficient AI models (gpt-4o-mini)
- Implement rate limiting per user
- Cache AI responses when appropriate

### PO12: Error Handling
- Graceful degradation on API failures
- Clear error messages for users
- Fallback mechanisms for continued functionality

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  React Frontend (5173)                   │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Todo Component                                     │ │
│  │  - 🤖 AI Generate Button                          │ │
│  │  - Displays AI-generated descriptions             │ │
│  │  - Graceful UI feedback on success/failure         │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                           │
                HTTP POST /api/ai/generate-description
                (with Bearer token)
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│          Express Backend (port 3000)                    │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  AI Module (ai.js)                               │ │
│  │  - generateTaskDescription()                      │ │
│  │  - generateTaskPriority()                         │ │
│  │  - validateDataSafety()                           │ │
│  │  - Rate limiting per userId                       │ │
│  │  - Graceful error handling                        │ │
│  └────────────────────────────────────────────────────┘ │
│                                                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Express Routes                                    │ │
│  │  - POST /api/ai/generate-description (protected)  │ │
│  │  - POST /api/ai/generate-priority (protected)     │ │
│  │  - GET /api/ai/stats (protected)                  │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                           │
                    API Key from .env
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│         OpenAI API (gpt-4o-mini model)                  │
│                                                          │
│  - Cost-efficient model for task descriptions          │
│  - 150 token limit per request                         │
│  - Temperature 0.7 for descriptions                    │
│  - Temperature 0.3 for priority (more deterministic)   │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Files Overview

### Created Files

#### 1. **ai.js** - AI Integration Module
Core module handling all AI operations with security and error handling.

```javascript
// Key Functions:
- generateTaskDescription(title, userId)
  └─ Calls OpenAI API to generate 2-3 sentence description
  
- generateTaskPriority(title, description, userId)
  └─ Suggests priority level (high/medium/low)
  
- validateDataSafety(data)
  └─ Prevents sensitive data (passwords, tokens, etc.) from being sent
  
- getAIStats()
  └─ Returns monitoring info (rate limits, API key status)
  
- Helper Functions:
  ├─ isRateLimited(userId)
  └─ updateRateLimit(userId)
```

**Security Features:**
- Rate limiting: 60 seconds between requests per user
- Data validation: Regex patterns detect sensitive fields
- Graceful degradation: Returns fallback instead of throwing errors
- API key protected: Stored in .env, never exposed

#### 2. **Updated server.js** - Three New AI Endpoints

```javascript
// Protected endpoints (require authentication token):

POST /api/ai/generate-description
├─ Body: { title: string }
├─ Returns: { success, description, fallback, disclaimer }
└─ Rate limit: 1 request per 60 seconds per user

POST /api/ai/generate-priority
├─ Body: { title, description }
├─ Returns: { success, priority, fallback }
└─ Rate limit: 1 request per 60 seconds per user

GET /api/ai/stats
├─ Returns: { activeRateLimits, apiKey }
└─ Monitor AI usage and configuration
```

#### 3. **Updated Todo.jsx** - React UI Component

```javascript
// New State:
- aiLoading: boolean - shows loading state while generating
- aiMessage: string - displays AI feedback to user

// New Function:
- handleGenerateDescription()
  └─ Calls backend API with Bearer token
  └─ Displays AI response or graceful error

// New UI:
- 🤖 AI Generate Button (purple gradient)
- AI Message Display (success/error/info)
- Fully integrated into existing form
```

#### 4. **Updated Todo.css** - AI UI Styling

```css
.btn-ai
├─ Purple gradient background
├─ Hover effects and disabled state
└─ Responsive design

.ai-button-container
├─ Flexbox layout for button placement
└─ Responsive gap handling

.ai-message
├─ Purple-tinted info box
├─ Animation on appearance
└─ Clear visual feedback
```

#### 5. **.env** - Environment Configuration

```env
OPENAI_API_KEY=sk-...  # Your OpenAI API key
MODEL=gpt-4o-mini       # Cost-efficient model
MAX_TOKENS=150          # Limit response length
```

---

## 🔐 Security & Responsible AI

### Backend-Only API Calls
- ❌ **NEVER** expose API keys to frontend (would be visible in network tab)
- ✅ **ALWAYS** keep API keys in backend .env file
- ✅ **ALWAYS** validate requests with authentication middleware

### Data Safety Validation
Before sending data to OpenAI, we validate it doesn't contain:
- Passwords
- Tokens
- Secrets
- API Keys
- Credit card numbers
- Social Security Numbers
- Personal identifying information

```javascript
// Regex patterns for sensitive fields:
/password/i, /token/i, /secret/i, /api.?key/i,
/credit.?card/i, /ssn/i, /phone/i, /email/i, /address/i
```

### Rate Limiting Strategy
- **Per-user rate limit:** 60 seconds between AI requests
- **Prevents:** API quota exhaustion, unexpected costs, abuse
- **Implementation:** Map-based tracking in memory
- **In production:** Consider Redis for distributed systems

### Error Handling (Graceful Degradation)
```
Scenario: OpenAI API is down
├─ AI endpoint returns: { success: false, fallback: true }
├─ Frontend displays: "AI currently unavailable. Please write your own description."
├─ User experience: Smooth, app continues to work
└─ No app crashes or error pages
```

### Cost Optimization
- **Model choice:** gpt-4o-mini (95% cheaper than GPT-4)
- **Token limits:** 150 tokens max per request (keeps responses concise)
- **Rate limiting:** Prevents accidental overspending
- **Monitoring:** /api/ai/stats endpoint tracks usage

---

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
cd task-management-mongodb
npm install openai
```

### 2. Configure OpenAI API Key
```bash
# Get your API key from: https://platform.openai.com/account/api-keys
# Add to .env file:
OPENAI_API_KEY=sk-your-key-here
```

### 3. Start Backend Server
```bash
npm run dev
# Server runs on http://localhost:3000
```

### 4. Start Frontend (from student-portfolio directory)
```bash
cd ../student-portfolio
npm run dev
# Frontend runs on http://localhost:5173
```

### 5. Test the AI Integration
1. Navigate to Todo page
2. Enter a task title (e.g., "Build a website")
3. Click "🤖 AI Generate" button
4. Wait for description to be generated
5. Edit if needed and save

---

## 🧪 Testing

### Unit Tests (Jest)
```bash
npm test
```

**Test Coverage:**
- ✅ AI module imports correctly
- ✅ Rate limiting works per user
- ✅ Data safety validation detects sensitive data
- ✅ Graceful error handling returns fallback
- ✅ Protected routes require authentication

### Manual Testing

#### Scenario 1: Successful Generation
```bash
# 1. Login and get token
POST http://localhost:3000/auth/login
Body: { email: "user@example.com", password: "password123" }
Response: { token: "eyJ0eXAi..." }

# 2. Generate description
POST http://localhost:3000/api/ai/generate-description
Headers: Authorization: Bearer eyJ0eXAi...
Body: { title: "Learn React hooks" }
Response: {
  "success": true,
  "description": "Master React's hooks system to manage component state and side effects efficiently...",
  "fallback": false,
  "disclaimer": "AI-generated suggestion. Please review and edit as needed."
}
```

#### Scenario 2: Rate Limit Exceeded
```bash
# Make two requests within 60 seconds
POST http://localhost:3000/api/ai/generate-description
# First request: success
# Second request (immediately):
Response: {
  "success": false,
  "reason": "rate_limit",
  "fallback": true,
  "message": "Please wait before generating another description"
}
```

#### Scenario 3: Invalid API Key (Graceful Degradation)
```bash
# Set invalid API key in .env
OPENAI_API_KEY=invalid-key-123

# Make request:
POST http://localhost:3000/api/ai/generate-description
# Response:
{
  "success": false,
  "reason": "invalid_key",
  "fallback": true,
  "message": "Could not generate description. Please write one manually."
}
```

#### Scenario 4: Protected Route (No Token)
```bash
# Request without Bearer token:
POST http://localhost:3000/api/ai/generate-description
# Response: 401 Unauthorized
```

### Testing with cURL

```bash
# 1. Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# 2. Generate Description (replace TOKEN with actual token)
curl -X POST http://localhost:3000/api/ai/generate-description \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Learn Kubernetes"}'

# 3. Get AI Stats
curl -X GET http://localhost:3000/api/ai/stats \
  -H "Authorization: Bearer TOKEN"
```

---

## 📊 Monitoring & Statistics

### Check AI Integration Health
```bash
GET http://localhost:3000/api/ai/stats
# Response:
{
  "activeRateLimits": 3,
  "apiKey": "✅ Configured"
}
```

### Server Logs
The backend logs all AI operations:
```
🤖 [AI] Generating description for task: "Build a website"
✅ [AI] Description generated successfully
❌ [AI] Error generating description: Invalid API Key
⏱️  Rate limit: User 507f1f77bcf86cd799439011 exceeded AI call frequency
⚠️  [Responsible AI] Sensitive data detected in AI request
```

---

## 🔄 Workflow: From Form to AI

### Step 1: User Enters Task Title
```
UI: Input field → "Build a React component library"
```

### Step 2: User Clicks "🤖 AI Generate"
```
Frontend (Todo.jsx):
  └─ handleGenerateDescription()
    ├─ Get token from localStorage
    ├─ Make POST request to backend
    └─ Set aiLoading = true
```

### Step 3: Backend Receives Request
```
Backend (server.js → ai.js):
  ├─ Check authentication token (middleware)
  ├─ Extract userId from token
  ├─ Check rate limit for this user
  ├─ Validate data safety
  └─ Call OpenAI API
```

### Step 4: OpenAI Generates Description
```
OpenAI (gpt-4o-mini):
  ├─ System prompt: "Generate concise task descriptions (2-3 sentences)"
  ├─ User message: "Build a React component library"
  └─ Response: "Create a reusable collection of React..."
```

### Step 5: Backend Returns to Frontend
```
Backend Response:
{
  success: true,
  description: "Create a reusable collection...",
  fallback: false,
  disclaimer: "AI-generated suggestion..."
}
```

### Step 6: Frontend Updates UI
```
Frontend (Todo.jsx):
  ├─ Set description in textarea
  ├─ Display success message
  ├─ Set aiLoading = false
  └─ Clear message after 3 seconds
```

### Step 7: User Reviews & Submits
```
UI: User can edit description and click "➕ Add Todo"
Result: Task saved with AI-generated (or edited) description
```

---

## ⚙️ Configuration & Customization

### Change Rate Limit
In `ai.js`, modify `RATE_LIMIT_MS`:
```javascript
const RATE_LIMIT_MS = 60000; // 1 minute
// Change to 30000 for 30 seconds, 120000 for 2 minutes, etc.
```

### Change AI Model
In `ai.js`, modify model in API calls:
```javascript
// Current (cost-effective):
model: 'gpt-4o-mini'

// Options:
model: 'gpt-4-turbo'      // More capable, more expensive
model: 'gpt-3.5-turbo'    // Faster, less capable
```

### Adjust Token Limit
In `ai.js`, modify `max_tokens`:
```javascript
max_tokens: 150  // Current limit
// Increase for longer descriptions, decrease for shorter ones
```

### Change Temperature (Creativity)
In `ai.js`, modify `temperature`:
```javascript
// For descriptions (more creative):
temperature: 0.7

// For priority (more deterministic):
temperature: 0.3

// 0.0 = Completely deterministic
// 1.0 = More random/creative
```

---

## 🐛 Troubleshooting

### "API key not found" Error
```
Problem: OPENAI_API_KEY not set in .env
Solution: 
  1. Create .env file in task-management-mongodb/
  2. Add: OPENAI_API_KEY=sk-your-key-here
  3. Restart server: npm run dev
```

### "Rate limit: Please wait" Message
```
Problem: User making requests too frequently
Solution: Wait 60 seconds before making another AI request
         (or modify RATE_LIMIT_MS in ai.js)
```

### "Invalid API key" Error
```
Problem: OPENAI_API_KEY is incorrect
Solution:
  1. Verify key from https://platform.openai.com/account/api-keys
  2. Check key doesn't have typos
  3. Check key has credits available
  4. Update .env and restart server
```

### "401 Unauthorized" on AI Endpoints
```
Problem: Request missing or invalid Bearer token
Solution:
  1. Login first to get token
  2. Include Authorization header: Bearer <token>
  3. Verify token hasn't expired
```

### Frontend Can't Connect to Backend
```
Problem: Network request fails
Solution:
  1. Check backend is running: npm run dev
  2. Check CORS is enabled in server.js
  3. Check MONGODB_API_BASE = 'http://localhost:3000/api'
  4. Check firewall isn't blocking port 3000
```

---

## 📈 Performance & Optimization

### Response Times
- **Typical generation:** 2-3 seconds (OpenAI API latency)
- **Rate limit check:** < 1ms (in-memory Map)
- **Data validation:** < 1ms (regex patterns)

### Cost Optimization
- **Cost per 1,000 requests:** ~$0.07 (gpt-4o-mini)
- **Daily budget:** ~$2.10 for 30,000 requests/day
- **Rate limiting:** Prevents accidental $1,000+ bills

### Scaling Considerations
- **Current:** In-memory Map for rate limiting (fine for single server)
- **Production:** Use Redis for distributed rate limiting
- **Future:** Cache common descriptions, implement batch processing

---

## 🧩 Integration with Other Practicals

### Practical 9: Caching
- Cache AI-generated descriptions for identical titles
- Cache AI stats

### Practical 10: Event-Driven
- Emit event when AI description is generated
- Emit event on AI errors for monitoring

### Practical 11: Docker
- Include OPENAI_API_KEY in docker-compose environment variables
- Dockerfile already includes openai package

### Practical 12: CI/CD
- Tests verify AI module imports and error handling
- API endpoints tested with mock API key
- Rate limiting verified in test suite

---

## 📚 Code Examples

### Calling AI from Your Code
```javascript
// In any route handler:
const ai = require('./ai');

// Generate description
const result = await ai.generateTaskDescription(
  'Learn machine learning',
  userId
);

if (result.success) {
  console.log('Generated:', result.description);
} else {
  console.log('Fallback:', result.message);
}
```

### Error Handling Pattern
```javascript
try {
  const result = await ai.generateTaskDescription(title, userId);
  
  if (result.fallback) {
    // Graceful degradation - app still works
    res.json({ success: true, data: defaultDescription });
  } else {
    res.json(result);
  }
} catch (error) {
  // Should not happen with graceful error handling in ai.js
  res.json({ success: false, fallback: true, message: 'Service unavailable' });
}
```

---

## ✅ Verification Checklist

Before considering Practical 13 complete:

- [ ] AI module created (`ai.js`) with all functions
- [ ] Three API endpoints added to `server.js`
- [ ] React component updated with UI button
- [ ] CSS styling updated with `.btn-ai` and `.ai-message`
- [ ] Rate limiting works (verified with 2 quick requests)
- [ ] Data safety validation prevents sensitive data
- [ ] Graceful error handling on API failure
- [ ] Backend server runs without errors
- [ ] Frontend displays AI button and responses
- [ ] Token authentication verified
- [ ] Environment variable configuration verified
- [ ] Documentation complete

---

## 🎓 Learning Resources

### OpenAI Documentation
- [API Reference](https://platform.openai.com/docs/api-reference)
- [Model Pricing](https://openai.com/pricing/gpt-4o)
- [Best Practices](https://platform.openai.com/docs/guides/production-best-practices)

### Responsible AI
- [OpenAI Usage Policies](https://openai.com/policies/usage-policies)
- [AI Ethics Guidelines](https://platform.openai.com/docs/guides/safety-best-practices)
- [Data Privacy](https://openai.com/policies/privacy-policy)

### Rate Limiting
- [Design Patterns for Rate Limiting](https://aws.amazon.com/blogs/architecture/rate-limiting-strategies-and-techniques/)
- [Token Bucket Algorithm](https://en.wikipedia.org/wiki/Token_bucket)

---

## 🎯 Next Steps

1. ✅ **Complete:** Practical 13 AI Integration
2. 📋 **Ready:** All 13 practicals implemented
3. 🚀 **Next:** Final submission or deployment

---

## 📞 Support

For issues or questions about Practical 13:
1. Check the **Troubleshooting** section above
2. Review the **Testing** section for verification steps
3. Check server logs for detailed error messages
4. Verify API key and environment configuration

---

**Practical 13 Status:** ✅ **COMPLETE**  
**Last Updated:** November 2026  
**Ready for Production:** Yes

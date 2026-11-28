/**
 * AI Integration Module
 * Practical 13: Responsible AI Integration
 * 
 * Features:
 * - OpenAI API integration (backend-only)
 * - Graceful error handling
 * - Rate limiting
 * - Responsible AI practices
 */

const OpenAI = require('openai');

// Initialize OpenAI client (API key from .env, never exposed to frontend)
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Rate limiting: track last AI call per user to prevent quota exhaustion
const userRateLimits = new Map();
const RATE_LIMIT_MS = 60000; // 1 minute between requests

/**
 * Check if user has exceeded rate limit
 */
function isRateLimited(userId) {
  const lastCall = userRateLimits.get(userId);
  if (!lastCall) return false;
  
  const timeSinceLastCall = Date.now() - lastCall;
  return timeSinceLastCall < RATE_LIMIT_MS;
}

/**
 * Update rate limit for user
 */
function updateRateLimit(userId) {
  userRateLimits.set(userId, Date.now());
}

/**
 * Generate task description using AI
 * Practical 13: Demonstrates secure AI integration with graceful degradation
 */
async function generateTaskDescription(title, userId) {
  try {
    // Check rate limit
    if (isRateLimited(userId)) {
      console.log(`⏱️  Rate limit: User ${userId} exceeded AI call frequency`);
      return {
        success: false,
        reason: 'rate_limit',
        fallback: true,
        message: 'Please wait before generating another description'
      };
    }

    // Validate input
    if (!title || title.trim().length === 0) {
      return {
        success: false,
        reason: 'invalid_input',
        fallback: true,
        message: 'Task title cannot be empty'
      };
    }

    console.log(`🤖 [AI] Generating description for task: "${title}"`);
    
    // Update rate limit immediately
    updateRateLimit(userId);

    // Call OpenAI API (GPT-4 Mini for cost-effectiveness)
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',  // Cost-efficient model
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that generates concise task descriptions. Keep descriptions to 2-3 sentences max. Be practical and specific.'
        },
        {
          role: 'user',
          content: `Write a concise task description for a task titled: "${title}"`
        }
      ],
      max_tokens: 150,  // Limit response length
      temperature: 0.7  // Balance between deterministic and creative
    });

    const description = completion.choices[0].message.content.trim();

    console.log(`✅ [AI] Description generated successfully`);

    return {
      success: true,
      description,
      fallback: false,
      disclaimer: 'AI-generated suggestion. Please review and edit as needed.'
    };

  } catch (error) {
    console.error(`❌ [AI] Error generating description:`, error.message);

    // Determine error type for better user feedback
    let reason = 'unknown';
    if (error.code === 'ERR_INVALID_API_KEY') {
      reason = 'invalid_key';
    } else if (error.code === 'ERR_RATE_LIMIT_EXCEEDED') {
      reason = 'quota_exceeded';
    } else if (error.message.includes('timeout')) {
      reason = 'timeout';
    }

    // Return graceful fallback (app continues to work)
    return {
      success: false,
      reason,
      fallback: true,
      message: 'Could not generate description. Please write one manually.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    };
  }
}

/**
 * Generate task priority using AI
 */
async function generateTaskPriority(title, description, userId) {
  try {
    if (isRateLimited(userId)) {
      return {
        success: false,
        reason: 'rate_limit',
        fallback: true
      };
    }

    console.log(`🤖 [AI] Generating priority for task: "${title}"`);
    
    updateRateLimit(userId);

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Analyze task urgency and suggest a priority level. Respond with ONLY one word: high, medium, or low.'
        },
        {
          role: 'user',
          content: `Task title: "${title}"\nDescription: ${description || 'None provided'}\n\nSuggest priority level.`
        }
      ],
      max_tokens: 10,
      temperature: 0.3  // More deterministic
    });

    const priority = completion.choices[0].message.content.trim().toLowerCase();
    
    // Validate priority
    if (!['high', 'medium', 'low'].includes(priority)) {
      return {
        success: false,
        reason: 'invalid_response',
        fallback: true
      };
    }

    console.log(`✅ [AI] Priority generated: ${priority}`);

    return {
      success: true,
      priority,
      fallback: false
    };

  } catch (error) {
    console.error(`❌ [AI] Error generating priority:`, error.message);
    return {
      success: false,
      reason: 'api_error',
      fallback: true
    };
  }
}

/**
 * Responsible AI check: validate data safety
 */
function validateDataSafety(data) {
  // ⚠️ NEVER send sensitive data to external AI APIs:
  const sensitivePatterns = [
    /password/i,
    /token/i,
    /secret/i,
    /api.?key/i,
    /credit.?card/i,
    /ssn/i,
    /phone/i,
    /email/i,
    /address/i
  ];

  const dataString = JSON.stringify(data);
  
  for (const pattern of sensitivePatterns) {
    if (pattern.test(dataString)) {
      console.warn(`⚠️  [Responsible AI] Sensitive data detected in AI request`);
      return false;
    }
  }

  return true;
}

/**
 * Get AI stats for monitoring
 */
function getAIStats() {
  return {
    activeRateLimits: userRateLimits.size,
    apiKey: process.env.OPENAI_API_KEY ? '✅ Configured' : '❌ Missing'
  };
}

module.exports = {
  generateTaskDescription,
  generateTaskPriority,
  validateDataSafety,
  getAIStats
};

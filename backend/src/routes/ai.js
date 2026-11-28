// Practical 13 - AI integration. The API key stays on the server only.
const router = require('express').Router();

const lastCall = new Map(); // simple rate limit: 1 request per user+title per minute
const WINDOW_MS = 60 * 1000;

const FALLBACK = { description: '', priority: null, fallback: true };

router.post('/generate-description', async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title || title.length > 120) return res.status(400).json({ error: 'A title (max 120 chars) is required' });

  const key = `${req.user.id}:${title.toLowerCase()}`;
  const now = Date.now();
  if (now - (lastCall.get(key) || 0) < WINDOW_MS) {
    return res.status(429).json({ error: 'Please wait a minute before regenerating for this task', ...FALLBACK });
  }
  lastCall.set(key, now);

  if (!process.env.GEMINI_API_KEY) return res.status(200).json({ ...FALLBACK, message: 'AI is not configured' });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const prompt =
      'You help manage a to-do list. For the task title below, reply with ONLY compact JSON: ' +
      '{"description":"one or two sentences","priority":"low|medium|high"}. ' +
      `Task title: ${JSON.stringify(title)}`;
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } }),
    });
    if (!r.ok) throw new Error(`AI provider returned ${r.status}`);
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
    const priority = ['low', 'medium', 'high'].includes(parsed.priority) ? parsed.priority : 'medium';
    res.status(200).json({ description: String(parsed.description || '').slice(0, 500), priority, fallback: false, aiGenerated: true });
  } catch (err) {
    // Graceful degradation: the app keeps working even if the AI call fails
    res.status(200).json({ ...FALLBACK, message: 'AI suggestion unavailable, please write it manually' });
  } finally {
    clearTimeout(timer);
  }
});

module.exports = router;

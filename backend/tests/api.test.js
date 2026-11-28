process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_secret';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');
const cache = require('../src/config/cache');

const token = jwt.sign({ id: '64b7f0f0f0f0f0f0f0f0f0f0', email: 'a@b.com' }, process.env.JWT_SECRET, { expiresIn: '1h' });
const auth = { Authorization: `Bearer ${token}` };

describe('Health and routing', () => {
  test('GET /health returns 200 and status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('unknown route returns structured JSON 404', async () => {
    const res = await request(app).get('/does-not-exist');
    expect(res.statusCode).toBe(404);
    expect(res.body.error).toBe('Route not found');
  });
});

describe('Authentication middleware', () => {
  test('GET /tasks without a token returns 401', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(401);
  });

  test('GET /tasks with a tampered token returns 401', async () => {
    const res = await request(app).get('/tasks').set('Authorization', `Bearer ${token}x`);
    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe('Invalid token');
  });

  test('GET /tasks with an expired token returns 401', async () => {
    const expired = jwt.sign({ id: 'x' }, process.env.JWT_SECRET, { expiresIn: -10 });
    const res = await request(app).get('/tasks').set('Authorization', `Bearer ${expired}`);
    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe('Token expired');
  });
});

describe('Validation middleware (runs before the database)', () => {
  test('POST /tasks without title returns 400', async () => {
    const res = await request(app).post('/tasks').set(auth).send({ description: 'no title' });
    expect(res.statusCode).toBe(400);
    expect(res.body.details).toContain('title is required');
  });

  test('POST /tasks with invalid priority returns 400', async () => {
    const res = await request(app).post('/tasks').set(auth).send({ title: 'x', priority: 'urgent' });
    expect(res.statusCode).toBe(400);
  });

  test('POST without JSON content-type returns 415', async () => {
    const res = await request(app).post('/tasks').set(auth).set('Content-Type', 'text/plain').send('hello');
    expect(res.statusCode).toBe(415);
  });

  test('GET /tasks/:id with a malformed id returns 400', async () => {
    const res = await request(app).get('/tasks/not-an-id').set(auth);
    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/register with a bad email returns 400', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'bad', password: '123456' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/register with a short password returns 400', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'a@b.com', password: '123' });
    expect(res.statusCode).toBe(400);
  });
});

describe('AI endpoint', () => {
  test('requires a title', async () => {
    const res = await request(app).post('/api/ai/generate-description').set(auth).send({});
    expect(res.statusCode).toBe(400);
  });

  test('degrades gracefully when no API key is configured', async () => {
    delete process.env.GEMINI_API_KEY;
    const res = await request(app).post('/api/ai/generate-description').set(auth).send({ title: 'Write report' });
    expect(res.statusCode).toBe(200);
    expect(res.body.fallback).toBe(true);
  });

  test('second request for the same title within a minute is rate limited', async () => {
    const res = await request(app).post('/api/ai/generate-description').set(auth).send({ title: 'Write report' });
    expect(res.statusCode).toBe(429);
  });
});

describe('Cache', () => {
  beforeEach(() => cache.flush());

  test('stores a value and counts a hit', () => {
    cache.set('k', [1, 2]);
    expect(cache.get('k')).toEqual([1, 2]);
    expect(cache.stats().hits).toBe(1);
  });

  test('records a miss and invalidates with del()', () => {
    expect(cache.get('missing')).toBeUndefined();
    cache.set('k', 1);
    cache.del('k');
    expect(cache.get('k')).toBeUndefined();
    expect(cache.stats().misses).toBe(2);
  });

  test('debug endpoint exposes cache stats', async () => {
    const res = await request(app).get('/api/debug/cache-stats').set(auth);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('hits');
  });
});

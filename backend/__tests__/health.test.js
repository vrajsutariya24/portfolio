/**
 * Health Check Tests
 * Practical 12: CI/CD Pipeline Test Suite
 */

const request = require('supertest');
const express = require('express');

// Create a minimal app for testing
const app = express();

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'Server is running',
    database: 'connected',
    timestamp: new Date().toISOString()
  });
});

describe('Health Check Endpoint', () => {
  
  test('GET /health returns 200 status', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.statusCode).toBe(200);
  });

  test('GET /health returns success true', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.body.success).toBe(true);
  });

  test('GET /health returns server status message', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.body.status).toBe('Server is running');
  });

  test('GET /health returns database connected status', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.body.database).toBe('connected');
  });

  test('GET /health returns valid timestamp', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.body.timestamp).toBeDefined();
    expect(new Date(response.body.timestamp)).toBeInstanceOf(Date);
  });

  test('GET /health returns JSON content type', async () => {
    const response = await request(app)
      .get('/health');
    
    expect(response.type).toBe('application/json');
  });
});

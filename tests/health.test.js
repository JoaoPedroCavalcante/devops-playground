/**
 * Testes de integração para as rotas de health check
 * Demonstra testes de API para pipelines CI/CD
 */

const request = require('supertest');
const app = require('../src/server');

describe('Health Check Endpoints', () => {
  describe('GET /api/health', () => {
    test('deve retornar status 200 e informações básicas de saúde', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      // Verificar estrutura da resposta
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('environment');
      expect(response.body).toHaveProperty('version');

      // Verificar tipos dos dados
      expect(typeof response.body.uptime).toBe('number');
      expect(typeof response.body.timestamp).toBe('string');
      expect(response.body.uptime).toBeGreaterThanOrEqual(0);
    });

    test('deve retornar timestamp em formato ISO', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      const timestamp = new Date(response.body.timestamp);
      expect(timestamp.toISOString()).toBe(response.body.timestamp);
    });
  });

  describe('GET /api/health/detailed', () => {
    test('deve retornar informações detalhadas do sistema', async () => {
      const response = await request(app)
        .get('/api/health/detailed')
        .expect(200);

      // Verificar estrutura básica
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('timestamp');
      
      // Verificar informações do sistema
      expect(response.body).toHaveProperty('system');
      expect(response.body.system).toHaveProperty('platform');
      expect(response.body.system).toHaveProperty('nodeVersion');
      expect(response.body.system).toHaveProperty('memory');
      expect(response.body.system).toHaveProperty('uptime');

      // Verificar informações da API
      expect(response.body).toHaveProperty('api');
      expect(response.body.api).toHaveProperty('version');
      expect(response.body.api).toHaveProperty('environment');

      // Verificar tipos das informações de memória
      expect(typeof response.body.system.memory.used).toBe('number');
      expect(typeof response.body.system.memory.total).toBe('number');
      expect(response.body.system.memory.used).toBeGreaterThan(0);
      expect(response.body.system.memory.total).toBeGreaterThan(0);
    });

    test('deve retornar uptime do processo e sistema', async () => {
      const response = await request(app)
        .get('/api/health/detailed')
        .expect(200);

      expect(typeof response.body.system.uptime.process).toBe('number');
      expect(typeof response.body.system.uptime.system).toBe('number');
      expect(response.body.system.uptime.process).toBeGreaterThanOrEqual(0);
      expect(response.body.system.uptime.system).toBeGreaterThanOrEqual(0);
    });
  });
});
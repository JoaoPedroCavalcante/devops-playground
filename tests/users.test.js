/**
 * Testes de integração para as rotas de usuários
 * Demonstra testes CRUD completos para APIs
 */

const request = require('supertest');
const app = require('../src/server');

describe('Users API Endpoints', () => {
  // Dados de teste
  const newUser = {
    name: 'Teste Usuario',
    email: 'teste@email.com',
    age: 25,
  };

  const invalidUser = {
    name: '',
    email: 'invalid-email',
  };

  let createdUserId;

  describe('GET /api/users', () => {
    test('deve retornar lista de usuários com paginação', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
      
      // Verificar estrutura da paginação
      expect(response.body.pagination).toHaveProperty('page');
      expect(response.body.pagination).toHaveProperty('limit');
      expect(response.body.pagination).toHaveProperty('total');
      expect(response.body.pagination).toHaveProperty('pages');
    });

    test('deve respeitar parâmetros de paginação', async () => {
      const response = await request(app)
        .get('/api/users?page=1&limit=2')
        .expect(200);

      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(2);
      expect(response.body.data.length).toBeLessThanOrEqual(2);
    });

    test('deve retornar usuários com estrutura correta', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      if (response.body.data.length > 0) {
        const user = response.body.data[0];
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('name');
        expect(user).toHaveProperty('email');
        expect(typeof user.id).toBe('number');
        expect(typeof user.name).toBe('string');
        expect(typeof user.email).toBe('string');
      }
    });
  });

  describe('POST /api/users', () => {
    test('deve criar um novo usuário com dados válidos', async () => {
      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('data');
      
      const userData = response.body.data;
      expect(userData).toHaveProperty('id');
      expect(userData.name).toBe(newUser.name);
      expect(userData.email).toBe(newUser.email);
      expect(userData.age).toBe(newUser.age);
      
      // Salvar ID para testes posteriores
      createdUserId = userData.id;
    });

    test('deve rejeitar usuário sem nome', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ email: 'teste@email.com' })
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('obrigatórios');
    });

    test('deve rejeitar usuário sem email', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ name: 'Teste' })
        .expect(400);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('obrigatórios');
    });

    test('deve rejeitar email duplicado', async () => {
      // Tentar criar usuário com email já existente
      const response = await request(app)
        .post('/api/users')
        .send(newUser)
        .expect(409);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('já cadastrado');
    });
  });

  describe('GET /api/users/:id', () => {
    test('deve retornar usuário específico por ID', async () => {
      if (!createdUserId) {
        // Criar usuário se não existir
        const createResponse = await request(app)
          .post('/api/users')
          .send({ name: 'Test User', email: 'test@example.com' });
        createdUserId = createResponse.body.data.id;
      }

      const response = await request(app)
        .get(`/api/users/${createdUserId}`)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data.id).toBe(createdUserId);
    });

    test('deve retornar 404 para usuário inexistente', async () => {
      const response = await request(app)
        .get('/api/users/99999')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('não encontrado');
    });
  });

  describe('PUT /api/users/:id', () => {
    test('deve atualizar usuário existente', async () => {
      if (!createdUserId) return;

      const updatedData = {
        name: 'Nome Atualizado',
        email: 'atualizado@email.com',
        age: 30,
      };

      const response = await request(app)
        .put(`/api/users/${createdUserId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body.data.name).toBe(updatedData.name);
      expect(response.body.data.email).toBe(updatedData.email);
      expect(response.body.data.age).toBe(updatedData.age);
    });

    test('deve retornar 404 para usuário inexistente', async () => {
      const response = await request(app)
        .put('/api/users/99999')
        .send({ name: 'Test', email: 'test@email.com' })
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('DELETE /api/users/:id', () => {
    test('deve deletar usuário existente', async () => {
      if (!createdUserId) return;

      const response = await request(app)
        .delete(`/api/users/${createdUserId}`)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('deletado');

      // Verificar se realmente foi deletado
      await request(app)
        .get(`/api/users/${createdUserId}`)
        .expect(404);
    });

    test('deve retornar 404 para usuário inexistente', async () => {
      const response = await request(app)
        .delete('/api/users/99999')
        .expect(404);

      expect(response.body).toHaveProperty('success', false);
    });
  });
});
/**
 * Testes de integração para as rotas de produtos
 * Demonstra testes de filtros, validações e operações especiais
 */

const request = require('supertest');
const app = require('../src/server');

describe('Products API Endpoints', () => {
  // Dados de teste
  const newProduct = {
    name: 'Produto Teste',
    price: 99.99,
    category: 'Teste',
    stock: 10,
  };

  let createdProductId;

  describe('GET /api/products', () => {
    test('deve retornar lista de produtos', async () => {
      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('total');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('deve filtrar produtos por categoria', async () => {
      const response = await request(app)
        .get('/api/products?category=' + encodeURIComponent('Eletrônicos'))
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.filters).toHaveProperty('category', 'Eletrônicos');
      
      // Verificar se todos os produtos retornados são da categoria solicitada
      response.body.data.forEach(product => {
        expect(product.category.toLowerCase()).toContain('eletrônicos'.toLowerCase());
      });
    });

    test('deve filtrar produtos por preço mínimo', async () => {
      const minPrice = 100;
      const response = await request(app)
        .get(`/api/products?minPrice=${minPrice}`)
        .expect(200);

      response.body.data.forEach(product => {
        expect(product.price).toBeGreaterThanOrEqual(minPrice);
      });
    });

    test('deve filtrar produtos por preço máximo', async () => {
      const maxPrice = 500;
      const response = await request(app)
        .get(`/api/products?maxPrice=${maxPrice}`)
        .expect(200);

      response.body.data.forEach(product => {
        expect(product.price).toBeLessThanOrEqual(maxPrice);
      });
    });

    test('deve filtrar produtos em estoque', async () => {
      const response = await request(app)
        .get('/api/products?inStock=true')
        .expect(200);

      response.body.data.forEach(product => {
        expect(product.stock).toBeGreaterThan(0);
      });
    });

    test('deve aplicar múltiplos filtros', async () => {
      const response = await request(app)
        .get('/api/products?category=' + encodeURIComponent('Acessórios') + '&minPrice=50&maxPrice=300&inStock=true')
        .expect(200);

      response.body.data.forEach(product => {
        expect(product.category.toLowerCase()).toContain('acessórios'.toLowerCase());
        expect(product.price).toBeGreaterThanOrEqual(50);
        expect(product.price).toBeLessThanOrEqual(300);
        expect(product.stock).toBeGreaterThan(0);
      });
    });
  });

  describe('POST /api/products', () => {
    test('deve criar um novo produto com dados válidos', async () => {
      const response = await request(app)
        .post('/api/products')
        .send(newProduct)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      
      const productData = response.body.data;
      expect(productData).toHaveProperty('id');
      expect(productData.name).toBe(newProduct.name);
      expect(productData.price).toBe(newProduct.price);
      expect(productData.category).toBe(newProduct.category);
      expect(productData.stock).toBe(newProduct.stock);
      
      createdProductId = productData.id;
    });

    test('deve rejeitar produto sem nome', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({
          price: 99.99,
          category: 'Teste',
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('obrigatórios');
    });

    test('deve rejeitar produto sem preço', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({
          name: 'Produto Teste',
          category: 'Teste',
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('obrigatórios');
    });

    test('deve rejeitar produto com preço zero ou negativo', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({
          name: 'Produto Teste',
          price: 0,
          category: 'Teste',
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('maior que zero');
    });

    test('deve rejeitar produto com preço negativo', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({
          name: 'Produto Teste',
          price: -10,
          category: 'Teste',
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('maior que zero');
    });
  });

  describe('GET /api/products/:id', () => {
    test('deve retornar produto específico por ID', async () => {
      if (!createdProductId) {
        // Criar produto se não existir
        const createResponse = await request(app)
          .post('/api/products')
          .send({
            name: 'Test Product',
            price: 50.00,
            category: 'Test',
            stock: 5,
          });
        createdProductId = createResponse.body.data.id;
      }

      const response = await request(app)
        .get(`/api/products/${createdProductId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdProductId);
    });

    test('deve retornar 404 para produto inexistente', async () => {
      const response = await request(app)
        .get('/api/products/99999')
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/products/:id/purchase', () => {
    test('deve processar compra com estoque suficiente', async () => {
      if (!createdProductId) return;

      const quantity = 2;
      const response = await request(app)
        .post(`/api/products/${createdProductId}/purchase`)
        .send({ quantity })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('quantity', quantity);
      expect(response.body.data).toHaveProperty('total');
      expect(response.body.data).toHaveProperty('remainingStock');
      expect(typeof response.body.data.total).toBe('number');
      expect(response.body.data.total).toBeGreaterThan(0);
    });

    test('deve rejeitar compra com estoque insuficiente', async () => {
      if (!createdProductId) return;

      const quantity = 1000; // Quantidade muito alta
      const response = await request(app)
        .post(`/api/products/${createdProductId}/purchase`)
        .send({ quantity })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('insuficiente');
      expect(response.body).toHaveProperty('available');
      expect(response.body).toHaveProperty('requested', quantity);
    });

    test('deve usar quantidade padrão 1 se não especificada', async () => {
      if (!createdProductId) return;

      const response = await request(app)
        .post(`/api/products/${createdProductId}/purchase`)
        .send({})
        .expect(200);

      expect(response.body.data.quantity).toBe(1);
    });

    test('deve retornar 404 para produto inexistente', async () => {
      const response = await request(app)
        .post('/api/products/99999/purchase')
        .send({ quantity: 1 })
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/products/:id', () => {
    test('deve atualizar produto existente', async () => {
      if (!createdProductId) return;

      const updatedData = {
        name: 'Produto Atualizado',
        price: 149.99,
        category: 'Categoria Atualizada',
        stock: 5,
      };

      const response = await request(app)
        .put(`/api/products/${createdProductId}`)
        .send(updatedData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updatedData.name);
      expect(response.body.data.price).toBe(updatedData.price);
      expect(response.body.data.category).toBe(updatedData.category);
      expect(response.body.data.stock).toBe(updatedData.stock);
    });
  });

  describe('DELETE /api/products/:id', () => {
    test('deve deletar produto existente', async () => {
      if (!createdProductId) return;

      const response = await request(app)
        .delete(`/api/products/${createdProductId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('deletado');

      // Verificar se realmente foi deletado
      await request(app)
        .get(`/api/products/${createdProductId}`)
        .expect(404);
    });
  });
});
/**
 * Configuração global dos testes Jest
 * Define timeout e configurações para testes de API
 */

// Aumentar timeout para testes de API
jest.setTimeout(10000);

// Configuração global para todos os testes
beforeAll(() => {
  // Silenciar logs durante os testes
  console.log = jest.fn();
  console.error = jest.fn();
});

afterAll(() => {
  // Restaurar logs após os testes
  console.log.mockRestore();
  console.error.mockRestore();
});
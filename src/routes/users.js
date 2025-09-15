/**
 * Rotas para gerenciamento de usuários (simulação)
 * Demonstra operações CRUD básicas para testes de API
 */

const express = require('express');
const router = express.Router();

// Simulação de banco de dados em memória
let users = [
  { id: 1, name: 'João Silva', email: 'joao@email.com', age: 25 },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com', age: 30 },
  { id: 3, name: 'Pedro Oliveira', email: 'pedro@email.com', age: 28 },
];

let nextId = 4;

// GET /api/users - Listar todos os usuários
router.get('/', (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  
  const paginatedUsers = users.slice(startIndex, endIndex);
  
  res.json({
    success: true,
    data: paginatedUsers,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total: users.length,
      pages: Math.ceil(users.length / limit),
    },
  });
});

// GET /api/users/:id - Buscar usuário por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado',
    });
  }
  
  res.json({
    success: true,
    data: user,
  });
});

// POST /api/users - Criar novo usuário
router.post('/', (req, res) => {
  const { name, email, age } = req.body;
  
  // Validação básica
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nome e email são obrigatórios',
    });
  }
  
  // Verificar se email já existe
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'Email já cadastrado',
    });
  }
  
  const newUser = {
    id: nextId++,
    name,
    email,
    age: age || null,
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    message: 'Usuário criado com sucesso',
    data: newUser,
  });
});

// PUT /api/users/:id - Atualizar usuário
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado',
    });
  }
  
  const { name, email, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Nome e email são obrigatórios',
    });
  }
  
  // Verificar se email já existe em outro usuário
  const existingUser = users.find(u => u.email === email && u.id !== id);
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'Email já cadastrado para outro usuário',
    });
  }
  
  users[userIndex] = { ...users[userIndex], name, email, age };
  
  res.json({
    success: true,
    message: 'Usuário atualizado com sucesso',
    data: users[userIndex],
  });
});

// DELETE /api/users/:id - Deletar usuário
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Usuário não encontrado',
    });
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Usuário deletado com sucesso',
    data: deletedUser,
  });
});

module.exports = router;
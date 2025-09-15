/**
 * Rotas para gerenciamento de produtos (simulação)
 * API de exemp  // Validação básica
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'Nome, preço e categoria são obrigatórios',
    });
  }
  
  // Validar preço separadamente
  const numericPrice = parseFloat(price);
  if (isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Preço deve ser maior que zero',
    });
  }trar diferentes cenários de teste
 */

const express = require('express');
const router = express.Router();

// Simulação de banco de dados em memória
let products = [
  { id: 1, name: 'Notebook Dell', price: 2500.99, category: 'Eletrônicos', stock: 10 },
  { id: 2, name: 'Mouse Logitech', price: 89.90, category: 'Acessórios', stock: 25 },
  { id: 3, name: 'Teclado Mecânico', price: 299.99, category: 'Acessórios', stock: 15 },
  { id: 4, name: 'Monitor 24"', price: 899.00, category: 'Eletrônicos', stock: 8 },
];

let nextId = 5;

// GET /api/products - Listar produtos com filtros
router.get('/', (req, res) => {
  let filteredProducts = [...products];
  
  // Filtros opcionais
  const { category, minPrice, maxPrice, inStock } = req.query;
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
  }
  
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  if (inStock === 'true') {
    filteredProducts = filteredProducts.filter(p => p.stock > 0);
  }
  
  res.json({
    success: true,
    data: filteredProducts,
    total: filteredProducts.length,
    filters: { category, minPrice, maxPrice, inStock },
  });
});

// GET /api/products/:id - Buscar produto por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produto não encontrado',
    });
  }
  
  res.json({
    success: true,
    data: product,
  });
});

// POST /api/products - Criar novo produto
router.post('/', (req, res) => {
  const { name, price, category, stock } = req.body;
  
  // Validações
  if (!name || price === undefined || price === null || !category) {
    return res.status(400).json({
      success: false,
      message: 'Nome, preço e categoria são obrigatórios',
    });
  }
  
  const numericPrice = parseFloat(price);
  if (isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Preço deve ser maior que zero',
    });
  }
  
  const newProduct = {
    id: nextId++,
    name,
    price: numericPrice,
    category,
    stock: parseInt(stock) || 0,
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Produto criado com sucesso',
    data: newProduct,
  });
});

// PUT /api/products/:id - Atualizar produto
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Produto não encontrado',
    });
  }
  
  const { name, price, category, stock } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'Nome, preço e categoria são obrigatórios',
    });
  }
  
  // Validar preço separadamente
  const numericPrice = parseFloat(price);
  if (isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Preço deve ser maior que zero',
    });
  }
  
  products[productIndex] = {
    ...products[productIndex],
    name,
    price: numericPrice,
    category,
    stock: parseInt(stock) || 0,
  };
  
  res.json({
    success: true,
    message: 'Produto atualizado com sucesso',
    data: products[productIndex],
  });
});

// DELETE /api/products/:id - Deletar produto
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Produto não encontrado',
    });
  }
  
  const deletedProduct = products.splice(productIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Produto deletado com sucesso',
    data: deletedProduct,
  });
});

// POST /api/products/:id/purchase - Simular compra (reduzir estoque)
router.post('/:id/purchase', (req, res) => {
  const id = parseInt(req.params.id);
  const { quantity = 1 } = req.body;
  
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Produto não encontrado',
    });
  }
  
  if (product.stock < quantity) {
    return res.status(400).json({
      success: false,
      message: 'Estoque insuficiente',
      available: product.stock,
      requested: quantity,
    });
  }
  
  product.stock -= quantity;
  
  res.json({
    success: true,
    message: `Compra realizada: ${quantity} unidade(s)`,
    data: {
      product: product.name,
      quantity,
      total: product.price * quantity,
      remainingStock: product.stock,
    },
  });
});

module.exports = router;
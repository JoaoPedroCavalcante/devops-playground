/**
 * Servidor Express principal para o projeto de estudos DevOps
 * Este servidor implementa APIs simples para demonstração de conceitos Git/GitHub
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

// Importar rotas
const healthRoutes = require('./routes/health');
const usersRoutes = require('./routes/users');
const productsRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de segurança e logging
app.use(helmet()); // Adiciona headers de segurança
app.use(cors()); // Permite requisições de diferentes origens
app.use(morgan('combined')); // Log das requisições
app.use(express.json()); // Parser JSON
app.use(express.urlencoded({ extended: true })); // Parser URL encoded

// Servir arquivos estáticos (frontend)
app.use(express.static(path.join(__dirname, '../public')));

// Rotas da API
app.use('/api/health', healthRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/products', productsRoutes);

// Rota principal - serve o frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Middleware de erro 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint não encontrado',
    path: req.originalUrl,
  });
});

// Middleware de tratamento de erros
app.use((err, req, res, _next) => {
  console.error('Erro:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Erro interno do servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!',
  });
});

// Iniciar servidor apenas se não estiver sendo testado
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📍 Acesse: http://localhost:${PORT}`);
    console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  });
}

module.exports = app;
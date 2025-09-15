/**
 * Rotas para health check e monitoramento do sistema
 * Essencial para pipelines CI/CD e monitoramento em produção
 */

const express = require('express');
const router = express.Router();

// GET /api/health - Verificação básica de saúde
router.get('/', (req, res) => {
  const healthCheck = {
    success: true,
    message: 'API funcionando corretamente',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: require('../../package.json').version,
  };

  res.status(200).json(healthCheck);
});

// GET /api/health/detailed - Verificação detalhada
router.get('/detailed', (req, res) => {
  const detailedHealth = {
    success: true,
    message: 'Sistema operacional',
    timestamp: new Date().toISOString(),
    system: {
      platform: process.platform,
      nodeVersion: process.version,
      memory: {
        used: Math.round((process.memoryUsage().heapUsed / 1024 / 1024) * 100) / 100,
        total: Math.round((process.memoryUsage().heapTotal / 1024 / 1024) * 100) / 100,
      },
      uptime: {
        process: Math.floor(process.uptime()),
        system: Math.floor(require('os').uptime()),
      },
    },
    api: {
      version: require('../../package.json').version,
      environment: process.env.NODE_ENV || 'development',
    },
  };

  res.status(200).json(detailedHealth);
});

module.exports = router;
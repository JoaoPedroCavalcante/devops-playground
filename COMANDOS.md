# Guia de Comandos - Site de Estudos DevOps

## 🚀 Comandos Essenciais para o Curso

### Configuração Inicial
```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/site-estudos-devops.git
cd site-estudos-devops

# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento (auto-reload)
npm run dev

# Iniciar servidor normal
npm start

# Parar servidor (Ctrl+C no terminal)
```

### Testes - COMANDOS PRINCIPAIS DO CURSO
```bash
# ⭐ COMANDO PRINCIPAL - Executar todos os testes
npm test

# Executar testes em modo watch (executa quando files são alterados)
npm run test:watch

# ⭐ COVERAGE - Executar testes com relatório de cobertura
npm run test:coverage

# Executar teste específico
npm test health.test.js
npm test users.test.js
npm test products.test.js

# Executar testes com mais detalhes
npm test -- --verbose

# Executar apenas testes que falharam na última execução
npm test -- --onlyFailures
```

### Qualidade de Código
```bash
# ⭐ LINT - Verificar qualidade do código
npm run lint

# Corrigir problemas automáticamente
npm run lint:fix

# Verificar apenas arquivos específicos
npm run lint src/routes/users.js
```

### Git/GitHub - Fluxo de Trabalho
```bash
# Status dos arquivos
git status

# Adicionar arquivos ao stage
git add .
git add src/routes/users.js

# Commit com mensagem
git commit -m "feat: adicionar validação de email"

# Push para repositório
git push origin main

# Criar e trocar para nova branch
git checkout -b feature/nova-funcionalidade

# Listar branches
git branch

# Trocar de branch
git checkout main
git checkout develop

# Merge de branch
git checkout main
git merge feature/nova-funcionalidade

# Criar tag de versão
git tag v1.0.0
git push origin v1.0.0
```

### APIs - Testes Manuais
```bash
# Health Check
curl http://localhost:3000/api/health
curl http://localhost:3000/api/health/detailed

# Usuários
curl http://localhost:3000/api/users
curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name":"João","email":"joao@email.com","age":25}'

# Produtos
curl http://localhost:3000/api/products
curl "http://localhost:3000/api/products?category=Eletrônicos"
```

### CI/CD - GitHub Actions
```bash
# Ver workflows no GitHub CLI
gh run list

# Ver detalhes de um workflow
gh run view <run-id>

# Ver logs de um workflow
gh run view <run-id> --log

# Reexecutar um workflow
gh run rerun <run-id>
```

### Debugging
```bash
# Ver logs do servidor
npm start

# Executar testes com logs detalhados
DEBUG=* npm test

# Ver versão do Node.js
node --version

# Ver versão do npm
npm --version

# Verificar dependências desatualizadas
npm outdated

# Auditoria de segurança
npm audit
npm audit fix
```

### Comandos de Produção
```bash
# Instalar apenas dependências de produção
npm ci --only=production

# Executar em modo produção
NODE_ENV=production npm start

# Build para produção (se aplicável)
npm run build
```

### Comandos de Limpeza
```bash
# Limpar node_modules e reinstalar
rm -rf node_modules
npm install

# Limpar cache do npm
npm cache clean --force

# Limpar coverage reports
rm -rf coverage
```

### Comandos para Exercícios do Curso

#### Exercício 1: Primeiro Commit
```bash
git add README.md
git commit -m "docs: atualizar documentação"
git push origin main
```

#### Exercício 2: Feature Branch
```bash
git checkout -b feature/adicionar-categoria
# fazer alterações
git add .
git commit -m "feat: adicionar campo categoria aos produtos"
git push origin feature/adicionar-categoria
# abrir PR no GitHub
```

#### Exercício 3: Testar CI/CD
```bash
# Trigger da pipeline
git push origin main

# Criar versão para deploy
git tag v1.1.0
git push origin v1.1.0
```

#### Exercício 4: Hotfix
```bash
git checkout main
git checkout -b hotfix/corrigir-bug-critico
# fazer correção
npm test
git add .
git commit -m "fix: corrigir validação de email"
git push origin hotfix/corrigir-bug-critico
git tag v1.0.1
git push origin v1.0.1
```

### Solução de Problemas Comuns

#### Erro: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

#### Erro: "Port already in use"
```bash
# Windows (PowerShell)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

#### Testes falhando
```bash
# Executar teste individual para debug
npm test -- --testNamePattern="deve criar usuário"

# Ver logs completos
npm test -- --verbose --no-coverage
```

#### Git: Resolver conflitos
```bash
# Ver status
git status

# Depois de resolver conflitos nos arquivos
git add .
git commit -m "resolve: conflitos de merge"
```

---

## 📝 Notas Importantes para o Curso

1. **Sempre executar testes antes de commit**:
   ```bash
   npm test && git commit -m "sua mensagem"
   ```

2. **Usar branches para features**:
   ```bash
   git checkout -b feature/nome-da-feature
   ```

3. **Acompanhar CI/CD no GitHub Actions**

4. **Revisar coverage regularmente**:
   ```bash
   npm run test:coverage
   # Abrir coverage/lcov-report/index.html
   ```

---

**💡 Dica**: Mantenha este arquivo aberto durante o curso para referência rápida dos comandos!
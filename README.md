# 🚀 Site de Estudos DevOps - Git & GitHub

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express-4.18+-blue)
![Jest](https://img.shields.io/badge/Jest-29+-red)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI/CD-orange)

Um projeto educacional completo para estudos de **Git**, **GitHub**, **CI/CD** e **DevOps**. Inclui APIs RESTful, testes automatizados, workflows de CI/CD e interface web interativa.

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação](#-instalação)
- [Comandos Principais](#-comandos-principais)
- [APIs Disponíveis](#-apis-disponíveis)
- [Testes](#-testes)
- [CI/CD](#-cicd)
- [Práticas DevOps](#-práticas-devops)
- [Contribuição](#-contribuição)

## 🎯 Visão Geral

Este projeto foi criado especificamente para **estudos de DevOps**, focando em:

- **Git/GitHub**: Fluxo de trabalho com branches, PRs e versionamento
- **CI/CD**: Pipelines automatizadas com GitHub Actions
- **Testes**: Testes automatizados com Jest e coverage
- **APIs**: RESTful APIs para demonstração de conceitos
- **Qualidade**: Linting, formatação e boas práticas

### 🎯 Ideal para:
- Cursos de DevOps e Git/GitHub
- Práticas de CI/CD
- Demonstração de workflows automatizados
- Testes de integração e qualidade de código

## ✨ Funcionalidades

### 🌐 **Interface Web**
- Dashboard interativo para testar APIs
- Gerenciamento de usuários e produtos
- Health checks em tempo real
- Design responsivo e moderno

### 🔧 **APIs RESTful**
- **Health Check**: Monitoramento do sistema
- **Usuários**: CRUD completo com validações
- **Produtos**: Gestão com filtros e compras
- **Documentação**: Endpoints bem documentados

### 🧪 **Testes Automatizados**
- Testes de integração com Jest
- Coverage reports detalhados
- Validação de APIs e business logic
- Setup para CI/CD

### ⚙️ **CI/CD Workflows**
- Pipeline completa de CI/CD
- Testes automatizados em PRs
- Deploy por tags de versão
- Verificações de segurança

## 📁 Estrutura do Projeto

```
site-estudos-devops/
├── .github/
│   └── workflows/           # GitHub Actions workflows
│       ├── ci-cd.yml       # Pipeline principal
│       ├── pr-tests.yml    # Testes em PRs
│       └── deploy.yml      # Deploy de produção
├── public/                 # Frontend (HTML, CSS, JS)
│   ├── index.html         # Interface principal
│   ├── styles.css         # Estilos CSS
│   └── script.js          # JavaScript client-side
├── src/                   # Backend (Node.js/Express)
│   ├── routes/           # Rotas da API
│   │   ├── health.js    # Health check endpoints
│   │   ├── users.js     # CRUD de usuários
│   │   └── products.js  # CRUD de produtos
│   └── server.js        # Servidor Express
├── tests/                # Testes automatizados
│   ├── health.test.js   # Testes de health check
│   ├── users.test.js    # Testes de usuários
│   ├── products.test.js # Testes de produtos
│   └── setup.js         # Configuração dos testes
├── .eslintrc.js          # Configuração ESLint
├── .gitignore           # Arquivos ignorados pelo Git
├── package.json         # Dependências e scripts
└── README.md           # Este arquivo
```

## 🚀 Instalação

### Pré-requisitos
- **Node.js** 16+ ([Download](https://nodejs.org))
- **npm** (incluído com Node.js)
- **Git** ([Download](https://git-scm.com))

### Passo a passo

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/site-estudos-devops.git
cd site-estudos-devops
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto**
```bash
npm start
```

4. **Acesse a aplicação**
- Frontend: http://localhost:3000
- API Health: http://localhost:3000/api/health

## 🛠️ Comandos Principais

### Desenvolvimento
```bash
# Iniciar servidor em modo desenvolvimento (com auto-reload)
npm run dev

# Executar testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test:coverage
```

### Qualidade de Código
```bash
# Executar linting
npm run lint

# Corrigir problemas de lint automaticamente
npm run lint:fix
```

### Produção
```bash
# Iniciar servidor em modo produção
npm start
```

## 📡 APIs Disponíveis

### Health Check
- `GET /api/health` - Status básico do sistema
- `GET /api/health/detailed` - Informações detalhadas

### Usuários
- `GET /api/users` - Listar usuários (com paginação)
- `GET /api/users/:id` - Buscar usuário por ID
- `POST /api/users` - Criar usuário
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Deletar usuário

### Produtos
- `GET /api/products` - Listar produtos (com filtros)
- `GET /api/products/:id` - Buscar produto por ID
- `POST /api/products` - Criar produto
- `PUT /api/products/:id` - Atualizar produto
- `DELETE /api/products/:id` - Deletar produto
- `POST /api/products/:id/purchase` - Simular compra

### Exemplos de Uso

#### Criar usuário
```bash
curl -X POST http://localhost:3000/api/users \\
  -H "Content-Type: application/json" \\
  -d '{"name": "João Silva", "email": "joao@email.com", "age": 25}'
```

#### Listar produtos com filtros
```bash
curl "http://localhost:3000/api/products?category=Eletrônicos&minPrice=100&inStock=true"
```

## 🧪 Testes

### Executar Testes
```bash
# Todos os testes
npm test

# Testes específicos
npm test -- health.test.js

# Com coverage
npm run test:coverage
```

### Estrutura dos Testes
- **Health Tests**: Verificações de status da API
- **Users Tests**: CRUD completo + validações
- **Products Tests**: Filtros, compras e validações

### Coverage
Os testes cobrem:
- ✅ Rotas da API
- ✅ Validações de entrada
- ✅ Códigos de status HTTP
- ✅ Estrutura das respostas
- ✅ Business logic

## 🔄 CI/CD

### Workflows Configurados

#### 1. **Pipeline Principal** (`ci-cd.yml`)
**Trigger**: Push na `main` ou `develop`, PRs para `main`
- Executa testes em múltiplas versões do Node.js
- Linting e verificações de qualidade
- Build e deploy (apenas na `main`)
- Upload de coverage reports

#### 2. **Testes em PRs** (`pr-tests.yml`)
**Trigger**: Abertura/atualização de PRs
- Testes rápidos focados em mudanças
- Linting apenas em arquivos modificados
- Comentários automáticos nos PRs

#### 3. **Deploy de Produção** (`deploy.yml`)
**Trigger**: Tags de versão (ex: `v1.0.0`)
- Build de produção
- Testes de aceitação
- Deploy simulado
- Health checks pós-deploy

### Como Usar os Workflows

1. **Para desenvolvimento normal**:
   - Faça commits normalmente
   - Os testes executam automaticamente

2. **Para criar um PR**:
   - Abra PR para `main`
   - Workflow de PR executa testes rápidos
   - Receba feedback automático

3. **Para deploy de produção**:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

## 📚 Práticas DevOps

### 🔍 **Monitoramento**
- Health checks implementados
- Logs estruturados
- Métricas de sistema

### 🛡️ **Segurança**
- Helmet.js para headers de segurança
- Validação de entrada
- Auditoria de dependências

### 📊 **Qualidade**
- ESLint para padrões de código
- Testes automatizados
- Coverage reports
- Code review via PRs

### 🚀 **Deployment**
- Versionamento semântico
- Deploy por tags
- Rollback automático em falhas

## 💡 Exercícios Práticos

### Para o Curso de Git/GitHub:

1. **Branching Strategy**
   ```bash
   # Criar feature branch
   git checkout -b feature/nova-api
   
   # Fazer alterações e commit
   git add .
   git commit -m "feat: adicionar endpoint de categorias"
   
   # Push e criar PR
   git push origin feature/nova-api
   ```

2. **Workflow de PRs**
   - Abrir PR com descrição detalhada
   - Aguardar CI passar
   - Revisar código
   - Fazer merge

3. **Hotfix em Produção**
   ```bash
   # Criar hotfix
   git checkout -b hotfix/corrigir-bug-critico
   
   # Corrigir e testar
   npm test
   
   # Deploy de emergência
   git tag v1.0.1
   git push origin v1.0.1
   ```

### Comandos Úteis para Estudo

```bash
# Ver histórico de commits
git log --oneline --graph

# Comparar branches
git diff main..develop

# Ver status dos workflows
gh run list

# Ver logs de um workflow
gh run view <run-id>
```

## 🤝 Contribuição

Este é um projeto educacional! Contribuições são bem-vindas:

1. Fork o projeto
2. Crie uma feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add: nova funcionalidade'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Commit
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `test:` Testes
- `refactor:` Refatoração
- `ci:` CI/CD

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 🎓 Para Instrutores

Este projeto foi desenvolvido para ser usado em **cursos de DevOps** e inclui:

- ✅ Exemplos práticos de Git workflows
- ✅ CI/CD pipeline completa
- ✅ Testes automatizados
- ✅ Documentação detalhada
- ✅ Exercícios práticos
- ✅ Boas práticas de desenvolvimento

### Material de Apoio

- **APIs simples** para demonstrações
- **Testes abrangentes** para validação
- **Workflows comentados** para explicações
- **Exercícios graduais** para prática

---

<div align="center">
  <p><strong>🎯 Projeto ideal para estudos de DevOps, Git e GitHub! 🎯</strong></p>
  <p>Desenvolvido com ❤️ para fins educacionais</p>
</div>
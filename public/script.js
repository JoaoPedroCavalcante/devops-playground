/**
 * JavaScript para interação com as APIs do backend
 * Demonstra operações CRUD e consumo de APIs REST
 */

// Configurações da API
const API_BASE = '/api';

// Elementos do DOM
const loadingElement = document.getElementById('loading');

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeForms();
    
    // Fazer health check inicial
    setTimeout(checkHealth, 500);
});

/**
 * Inicializa o sistema de abas
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active de todos os botões e conteúdos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Adiciona active ao botão clicado e conteúdo correspondente
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

/**
 * Inicializa os formulários
 */
function initializeForms() {
    // Formulário de usuários
    const userForm = document.getElementById('user-form');
    if (userForm) {
        userForm.addEventListener('submit', handleUserSubmit);
    }
    
    // Formulário de produtos
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
}

/**
 * Funções utilitárias
 */
function showLoading() {
    loadingElement.classList.remove('hidden');
}

function hideLoading() {
    loadingElement.classList.add('hidden');
}

function displayResult(elementId, content) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = content;
    }
}

function clearResults(elementId) {
    displayResult(elementId, '');
}

function formatJSON(data) {
    return `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}

function showError(message) {
    return `<div class="error"><i class="fas fa-exclamation-triangle"></i> ${message}</div>`;
}

function showSuccess(message) {
    return `<div class="success"><i class="fas fa-check-circle"></i> ${message}</div>`;
}

/**
 * Função genérica para fazer requisições à API
 */
async function apiRequest(url, options = {}) {
    try {
        showLoading();
        
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        const response = await fetch(API_BASE + url, {
            ...defaultOptions,
            ...options,
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || `HTTP ${response.status}`);
        }
        
        return { success: true, data };
    } catch (error) {
        console.error('Erro na requisição:', error);
        return { success: false, error: error.message };
    } finally {
        hideLoading();
    }
}

/**
 * Health Check Functions
 */
async function checkHealth() {
    const result = await apiRequest('/health');
    
    if (result.success) {
        const healthData = result.data;
        const content = `
            ${showSuccess('Sistema funcionando corretamente!')}
            ${formatJSON(healthData)}
        `;
        displayResult('health-result', content);
    } else {
        displayResult('health-result', showError(result.error));
    }
}

async function checkDetailedHealth() {
    const result = await apiRequest('/health/detailed');
    
    if (result.success) {
        const healthData = result.data;
        const content = `
            ${showSuccess('Health check detalhado executado!')}
            ${formatJSON(healthData)}
        `;
        displayResult('health-result', content);
    } else {
        displayResult('health-result', showError(result.error));
    }
}

/**
 * User Management Functions
 */
async function handleUserSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;
    const age = document.getElementById('user-age').value;
    
    const userData = {
        name,
        email,
        age: age ? parseInt(age) : null,
    };
    
    const result = await apiRequest('/users', {
        method: 'POST',
        body: JSON.stringify(userData),
    });
    
    if (result.success) {
        document.getElementById('user-form').reset();
        const content = `
            ${showSuccess('Usuário criado com sucesso!')}
            ${formatJSON(result.data)}
        `;
        displayResult('users-result', content);
    } else {
        displayResult('users-result', showError(result.error));
    }
}

async function loadUsers() {
    const result = await apiRequest('/users');
    
    if (result.success) {
        const users = result.data.data;
        
        let content = showSuccess(`${users.length} usuário(s) encontrado(s)`);
        
        if (users.length > 0) {
            content += `
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Idade</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${users.map(user => `
                            <tr>
                                <td>${user.id}</td>
                                <td>${user.name}</td>
                                <td>${user.email}</td>
                                <td>${user.age || 'N/A'}</td>
                                <td class="item-actions">
                                    <button class="btn btn-danger btn-small" onclick="deleteUser(${user.id})">
                                        <i class="fas fa-trash"></i> Deletar
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }
        
        displayResult('users-result', content);
    } else {
        displayResult('users-result', showError(result.error));
    }
}

async function deleteUser(id) {
    if (!confirm('Tem certeza que deseja deletar este usuário?')) {
        return;
    }
    
    const result = await apiRequest(`/users/${id}`, {
        method: 'DELETE',
    });
    
    if (result.success) {
        const content = `
            ${showSuccess('Usuário deletado com sucesso!')}
            ${formatJSON(result.data)}
        `;
        displayResult('users-result', content);
        
        // Recarregar a lista após 2 segundos
        setTimeout(loadUsers, 2000);
    } else {
        displayResult('users-result', showError(result.error));
    }
}

/**
 * Product Management Functions
 */
async function handleProductSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('product-name').value;
    const price = document.getElementById('product-price').value;
    const category = document.getElementById('product-category').value;
    const stock = document.getElementById('product-stock').value;
    
    const productData = {
        name,
        price: parseFloat(price),
        category,
        stock: stock ? parseInt(stock) : 0,
    };
    
    const result = await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(productData),
    });
    
    if (result.success) {
        document.getElementById('product-form').reset();
        const content = `
            ${showSuccess('Produto criado com sucesso!')}
            ${formatJSON(result.data)}
        `;
        displayResult('products-result', content);
    } else {
        displayResult('products-result', showError(result.error));
    }
}

async function loadProducts() {
    // Coletar filtros
    const category = document.getElementById('filter-category').value;
    const minPrice = document.getElementById('filter-min-price').value;
    const maxPrice = document.getElementById('filter-max-price').value;
    const inStock = document.getElementById('filter-in-stock').checked;
    
    // Construir query string
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    if (inStock) params.append('inStock', 'true');
    
    const queryString = params.toString();
    const url = `/products${queryString ? '?' + queryString : ''}`;
    
    const result = await apiRequest(url);
    
    if (result.success) {
        const products = result.data.data;
        
        let content = showSuccess(`${products.length} produto(s) encontrado(s)`);
        
        if (products.length > 0) {
            content += `
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Preço</th>
                            <th>Categoria</th>
                            <th>Estoque</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${products.map(product => `
                            <tr>
                                <td>${product.id}</td>
                                <td>${product.name}</td>
                                <td>R$ ${product.price.toFixed(2)}</td>
                                <td>${product.category}</td>
                                <td>${product.stock}</td>
                                <td class="item-actions">
                                    <button class="btn btn-secondary btn-small" onclick="purchaseProduct(${product.id})">
                                        <i class="fas fa-shopping-cart"></i> Comprar
                                    </button>
                                    <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">
                                        <i class="fas fa-trash"></i> Deletar
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `;
        }
        
        displayResult('products-result', content);
    } else {
        displayResult('products-result', showError(result.error));
    }
}

async function purchaseProduct(id) {
    const quantity = prompt('Quantas unidades deseja comprar?', '1');
    
    if (!quantity || quantity <= 0) {
        return;
    }
    
    const result = await apiRequest(`/products/${id}/purchase`, {
        method: 'POST',
        body: JSON.stringify({ quantity: parseInt(quantity) }),
    });
    
    if (result.success) {
        const content = `
            ${showSuccess('Compra realizada com sucesso!')}
            ${formatJSON(result.data)}
        `;
        displayResult('products-result', content);
        
        // Recarregar a lista após 2 segundos
        setTimeout(loadProducts, 2000);
    } else {
        displayResult('products-result', showError(result.error));
    }
}

async function deleteProduct(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) {
        return;
    }
    
    const result = await apiRequest(`/products/${id}`, {
        method: 'DELETE',
    });
    
    if (result.success) {
        const content = `
            ${showSuccess('Produto deletado com sucesso!')}
            ${formatJSON(result.data)}
        `;
        displayResult('products-result', content);
        
        // Recarregar a lista após 2 segundos
        setTimeout(loadProducts, 2000);
    } else {
        displayResult('products-result', showError(result.error));
    }
}

// Exportar funções para uso global
window.checkHealth = checkHealth;
window.checkDetailedHealth = checkDetailedHealth;
window.loadUsers = loadUsers;
window.deleteUser = deleteUser;
window.loadProducts = loadProducts;
window.purchaseProduct = purchaseProduct;
window.deleteProduct = deleteProduct;
window.clearResults = clearResults;
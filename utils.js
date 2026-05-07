// TÉCNICA MAP: Transforma dados em HTML[cite: 16]
export function renderClientList(container, clientes) {
    container.innerHTML = clientes.map(cliente => `
        <div class="cliente-card">
            <div class="cliente-info">
                <h3>${cliente.nome}</h3>
                <p>${cliente.email}</p>
            </div>
            <button class="btn-excluir" data-id="${cliente.id}">Excluir</button>
        </div>
    `).join('');
}

// TÉCNICA REDUCE: Conta clientes de forma funcional[cite: 16]
export const contarClientes = (lista) => lista.reduce((acc) => acc + 1, 0);

// TÉCNICA FIND: Verifica duplicidade de e-mail[cite: 16]
export const isEmailDuplicate = (lista, email) => Boolean(lista.find(c => c.email === email));

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isValidNome = (nome) => nome.length >= 3;

// Gera ID único[cite: 16]
export const gerarId = (lista) => lista.length ? Math.max(...lista.map(c => c.id)) + 1 : 1;

export function showMessage(container, texto, tipo) {
    container.textContent = texto;
    container.className = `mensagem ${tipo}`;
}
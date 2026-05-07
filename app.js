import { Cliente } from './classes.js';
import {
    gerarId,
    renderClientList,
    showMessage,
    contarClientes,
    isEmailDuplicate,
    isValidEmail,
    isValidNome,
} from './utils.js';

const form = document.getElementById('formularioCadastro');
const listaContainer = document.getElementById('listaClientes');
const msgDiv = document.getElementById('mensagem');

let clientes = JSON.parse(localStorage.getItem('clientes')) || [];

const atualizarUI = (lista) => {
    renderClientList(listaContainer, lista);
    localStorage.setItem('clientes', JSON.stringify(lista));
    console.log('Total de clientes:', contarClientes(lista));
};

const obterDadosFormulario = () => ({
    nome: document.getElementById('nome').value.trim(),
    email: document.getElementById('email').value.trim(),
});

const criarCliente = ({ nome, email }, lista) => new Cliente(gerarId(lista), nome, email);
const adicionarCliente = (lista, cliente) => [...lista, cliente];
const removerCliente = (lista, id) => lista.filter(c => c.id !== id);

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { nome, email } = obterDadosFormulario();

    if (!nome) return showMessage(msgDiv, 'Nome é obrigatório!', 'erro');
    if (!isValidNome(nome)) return showMessage(msgDiv, 'Nome muito curto!', 'erro');
    if (!email) return showMessage(msgDiv, 'E-mail é obrigatório!', 'erro');
    if (!isValidEmail(email)) return showMessage(msgDiv, 'E-mail inválido!', 'erro');
    if (isEmailDuplicate(clientes, email)) return showMessage(msgDiv, 'E-mail já existe!', 'erro');

    clientes = adicionarCliente(clientes, criarCliente({ nome, email }, clientes));
    form.reset();
    atualizarUI(clientes);
    showMessage(msgDiv, '✓ Cadastrado com sucesso!', 'sucesso');
});

listaContainer.addEventListener('click', (e) => {
    if (!e.target.classList.contains('btn-excluir')) return;
    const id = Number(e.target.dataset.id);
    clientes = removerCliente(clientes, id);
    atualizarUI(clientes);
});

atualizarUI(clientes);
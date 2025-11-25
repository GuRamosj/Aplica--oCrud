// Coloque aqui sua API do CrudCrud
const API_URL = "https://crudcrud.com/api/67f4c51d0e184024b7cc48bb3c217be4/clientes";


const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");


// Carregar clientes ao iniciar
document.addEventListener("DOMContentLoaded", carregarClientes);


// Cadastrar novo cliente
form.addEventListener("submit", (e) => {
e.preventDefault();


const nome = document.getElementById("nome").value;
const email = document.getElementById("email").value;


const novoCliente = { nome, email };


fetch(API_URL, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(novoCliente)
})
.then(() => {
form.reset();
carregarClientes();
})
.catch((erro) => console.error("Erro ao cadastrar:", erro));
});


// Função para listar clientes
function carregarClientes() {
fetch(API_URL)
.then((res) => res.json())
.then((clientes) => {
lista.innerHTML = "";


clientes.forEach((cliente) => {
const li = document.createElement("li");


li.innerHTML = `
<strong>${cliente.nome}</strong> — ${cliente.email}
<button onclick="excluirCliente('${cliente._id}')">Excluir</button>
`;


lista.appendChild(li);
});
})
.catch((erro) => console.error("Erro ao carregar:", erro));
}


// Excluir cliente
function excluirCliente(id) {
fetch(`${API_URL}/${id}`, { method: "DELETE" })
.then(() => carregarClientes())
.catch((erro) => console.error("Erro ao excluir:", erro));
}
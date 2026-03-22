const apiProdutos = "/api/produtos";
const apiPedidos = "/api/pedidos";

async function carregarProdutos() {
  const resposta = await fetch(apiProdutos);
  const produtos = await resposta.json();

  const lista = document.getElementById("listaProdutos");
  lista.innerHTML = "";

  produtos.forEach(produto => {
    const li = document.createElement("li");
    li.innerHTML = `
      ID: ${produto.id} | ${produto.nome} | R$ ${produto.preco} | Qtd: ${produto.quantidade}
      <button onclick="deletarProduto(${produto.id})">Excluir</button>
    `;
    lista.appendChild(li);
  });
}

async function carregarPedidos() {
  const resposta = await fetch(apiPedidos);
  const pedidos = await resposta.json();

  const lista = document.getElementById("listaPedidos");
  lista.innerHTML = "";

  pedidos.forEach(pedido => {
    const li = document.createElement("li");
    li.innerHTML = `
      Pedido ${pedido.id} | Cliente: ${pedido.cliente} | Total: R$ ${pedido.total}
      <button onclick="deletarPedido(${pedido.id})">Excluir</button>
    `;
    lista.appendChild(li);
  });
}

document.getElementById("formProduto").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const preco = document.getElementById("preco").value;
  const quantidade = document.getElementById("quantidade").value;

  await fetch(apiProdutos, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, preco, quantidade })
  });

  e.target.reset();
  carregarProdutos();
});

document.getElementById("formPedido").addEventListener("submit", async (e) => {
  e.preventDefault();

  const cliente = document.getElementById("cliente").value;
  const produtoId = document.getElementById("produtoId").value;
  const quantidade = document.getElementById("quantidadePedido").value;

  await fetch(apiPedidos, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cliente,
      itens: [{ id: produtoId, quantidade }]
    })
  });

  e.target.reset();
  carregarPedidos();
});

async function deletarProduto(id) {
  await fetch(`${apiProdutos}/${id}`, { method: "DELETE" });
  carregarProdutos();
}

async function deletarPedido(id) {
  await fetch(`${apiPedidos}/${id}`, { method: "DELETE" });
  carregarPedidos();
}

carregarProdutos();
carregarPedidos();
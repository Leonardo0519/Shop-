const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    alert("Produto adicionado ao carrinho!");
  });
});


const listaCompras = [
  { id: 1, nome: "Produto 1", preco: 50.00 },
  { id: 2, nome: "Produto 2", preco: 80.00 },
  { id: 3, nome: "Produto 3", preco: 120.00 },
];

let carrinho = [];

// Função para Elementos DOM

const listaProdutos = document.getElementById("lista de compras");
const listaCarrinho = document.getElementById("carrinho");
const totalProdutos = document.getElementById("total");

// Função para renderizar produtos
function renderizarProdutos() {
  listaProdutos.innerHTML = "";

  produtos.forEach(produto => {
    const div = document.createElement("div");
    div.classList.add("produto");

    div.innerHTML = `
    <h3>${produto.nome}</h3>
      <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
      <button onclick="adicionarAoCarrinho(${produto.id})">
        Comprar
      </button>
    `;

    listaProdutos.appendChild(div);
  });
}

// Adicionar produto ao carrinho
function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  renderizarCarrinho();
}

// Renderizar carrinho
function renderizarCarrinho() {
  listaCarrinho.innerHTML = "";

  carrinho.forEach(produto => {
    const li = document.createElement("li");
    li.textContent = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
    listaCarrinho.appendChild(li);
  });

   atualizarTotal();
}

// Calcular total
function atualizarTotal() {
  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0);
  totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
}

// Inicializar
renderizarProdutos();
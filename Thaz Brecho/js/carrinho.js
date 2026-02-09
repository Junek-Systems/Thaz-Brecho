let carrinho = [];

function adicionarQuantidade(nome, preco) {
    const item = carrinho.find(p => p.nome === nome);

    if (item) {
        item.qtd++;
    } else {
        carrinho.push({ nome, preco, qtd: 1 });
    }

    renderCarrinho();
}

function removerQuantidade(nome, preco) {
    const item = carrinho.find(p => p.nome === nome);

    if (!item) return;

    item.qtd--;

    if (item.qtd <= 0) {
        carrinho = carrinho.filter(p => p.nome !== nome);
    }

    renderCarrinho();
}

function removerItem(nome) {
    carrinho = carrinho.filter(p => p.nome !== nome);
    renderCarrinho();
}

function renderCarrinho() {
    const lista = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    lista.innerHTML = "";
    let total = 0;

    carrinho.forEach(item => {
        total += item.preco * item.qtd;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.nome} (${item.qtd}x) - R$ ${(item.preco * item.qtd).toFixed(2)}
            <button onclick="removerItem('${item.nome}')">✕</button>
        `;
        lista.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
}

function checkoutWhats() {
    if (carrinho.length === 0) {
        alert("Sua cesta está vazia!");
        return;
    }

    let msg = "Olá! Quero finalizar meu pedido:%0A%0A";
    let total = 0;

    carrinho.forEach(item => {
        msg += `• ${item.nome} (${item.qtd}x) - R$ ${(item.preco * item.qtd).toFixed(2)}%0A`;
        total += item.preco * item.qtd;
    });

    msg += `%0A Total: R$ ${total.toFixed(2)}`;

    window.open(
        `https://wa.me/55SEUNUMEROAQUI?text=${msg}`,
        "_blank"
    );
}

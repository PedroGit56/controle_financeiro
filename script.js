const descricao = document.getElementById("descricao");
const valor = document.getElementById("valor");
const tipo = document.getElementById("tipo");
const data = document.getElementById("data");
const botao = document.getElementById("add");
const saldoElemento = document.getElementById("saldo");
const lista = document.querySelector(".bloco-transacoes");

let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];


botao.addEventListener("click", function () {

    if (
        descricao.value.trim() === "" ||
        valor.value === "" ||
        tipo.value === "" ||
        data.value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    const novaTransacao = {
        id: Date.now(),
        descricao: descricao.value.trim(),
        valor: Number(valor.value),
        tipo: tipo.value,
        data: data.value
    };

    transacoes.push(novaTransacao);

    salvarLocalStorage();
    renderizarTransacoes();
    atualizarSaldo();
    limparFormulario();
});


lista.addEventListener("click", function (e) {
    if (e.target.classList.contains("btn-delete")) {
        const id = Number(e.target.dataset.id);
        deletarTransacao(id);
    }
});



function renderizarTransacoes() {

    lista.innerHTML = "<h2>Lista de Transações</h2>";

    if (transacoes.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.textContent = "Ainda não há transações.";
        mensagem.style.textAlign = "center";
        mensagem.style.opacity = "0.8";
        lista.appendChild(mensagem);
        return;
    }

    transacoes.forEach(function (transacao) {

        const item = document.createElement("div");

        item.style.display = "flex";
        item.style.justifyContent = "space-between";
        item.style.background = "white";
        item.style.padding = "10px";
        item.style.borderRadius = "8px";
        item.style.color = "black";
        item.style.fontWeight = "bold";
        item.style.marginBottom = "8px";

        const valorFormatado =
            transacao.tipo === "saida"
                ? `- R$ ${transacao.valor.toFixed(2)}`
                : `+ R$ ${transacao.valor.toFixed(2)}`;

        const corValor =
            transacao.tipo === "saida" ? "red" : "green";

        item.innerHTML = `
            <span>${transacao.descricao}</span>
            <span style="color:${corValor}; font-weight:bold;">
                ${valorFormatado}
            </span>
            <button data-id="${transacao.id}" class="btn-delete">
                X
            </button>
        `;

        lista.appendChild(item);
    });
}

function atualizarSaldo() {

    let saldo = 0;

    transacoes.forEach(function (transacao) {
        if (transacao.tipo === "entrada") {
            saldo += transacao.valor;
        } else {
            saldo -= transacao.valor;
        }
    });

    saldoElemento.textContent = saldo.toFixed(2);

    saldoElemento.style.color = saldo >= 0 ? "lightgreen" : "red";
}

function deletarTransacao(id) {

    transacoes = transacoes.filter(function (transacao) {
        return transacao.id !== id;
    });

    salvarLocalStorage();
    renderizarTransacoes();
    atualizarSaldo();
}

function salvarLocalStorage() {
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

function limparFormulario() {
    descricao.value = "";
    valor.value = "";
    tipo.value = "";
    data.value = "";
}


renderizarTransacoes();
atualizarSaldo();

'use strict';

// ==========================
// TEMA
// ==========================

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo) {
    document.body.classList.remove("dark-theme", "light-theme");
    document.body.classList.add(temaSalvo);
}

const switcher = document.querySelector(".btn");

if (switcher) {

    switcher.textContent =
        document.body.classList.contains("dark-theme")
            ? "Modo claro"
            : "Modo escuro";

    switcher.addEventListener("click", function () {

        document.body.classList.toggle("dark-theme");
        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("dark-theme")) {

            this.textContent = "Modo claro";
            localStorage.setItem("tema", "dark-theme");

        } else {

            this.textContent = "Modo escuro";
            localStorage.setItem("tema", "light-theme");

        }

    });
}


// ==========================
// CARRINHO
// ==========================

let carrinho =
    JSON.parse(localStorage.getItem("carrinho")) || [];


// ==========================
// SALVAR CARRINHO
// ==========================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

}


// ==========================
// CONVERTER PREÇO
// ==========================

function converterPreco(preco) {

    if (typeof preco === "number") {
        return preco;
    }

    if (preco === null || preco === undefined) {
        return NaN;
    }

    let texto = String(preco)
        .replace("R$", "")
        .trim();

    // Caso brasileiro: 1.299,90
    if (texto.includes(",")) {

        texto = texto
            .replace(/\./g, "")
            .replace(",", ".");

    }

    return Number(texto);
}


// ==========================
// FORMATAR PREÇO
// ==========================

function formatarPreco(preco) {

    const valor = converterPreco(preco);

    if (isNaN(valor)) {
        return "R$ 0,00";
    }

    return "R$ " +
        valor
            .toFixed(2)
            .replace(".", ",");
}


// ==========================
// ADICIONAR AO CARRINHO
// ==========================

function adicionarCarrinho(nome, preco) {

    const valorProduto =
        converterPreco(preco);

    if (isNaN(valorProduto)) {

        console.error(
            "Preço inválido:",
            preco
        );

        return;
    }

    carrinho.push({

        nome: nome,

        preco:
            formatarPreco(valorProduto),

        valor:
            valorProduto

    });

    salvarCarrinho();

    atualizarCarrinho();

    mostrarNotificacaoCarrinho();

}


// ==========================
// REMOVER ITEM
// ==========================

function removerItem(index) {

    carrinho.splice(index, 1);

    salvarCarrinho();

    atualizarCarrinho();

}


// ==========================
// ATUALIZAR CARRINHO
// ==========================

function atualizarCarrinho() {

    const lista =
        document.getElementById(
            "listaCarrinho"
        );

    const vazio =
        document.getElementById(
            "carrinhoVazio"
        );

    const contador =
        document.getElementById(
            "contadorCarrinho"
        );

    const totalCarrinho =
        document.getElementById(
            "totalCarrinho"
        );


    // CONTADOR

    if (contador) {

        contador.textContent =
            carrinho.length;

    }


    // SE NÃO ESTIVER NA PÁGINA DO CARRINHO

    if (!lista || !vazio) {
        return;
    }


    lista.innerHTML = "";

    let total = 0;


    // CARRINHO VAZIO

    if (carrinho.length === 0) {

        vazio.style.display =
            "block";

        if (totalCarrinho) {

            totalCarrinho.textContent =
                "Total: R$ 0,00";

        }

        return;
    }


    vazio.style.display =
        "none";


    // PRODUTOS

    carrinho.forEach(
        (item, index) => {

            const valor =
                converterPreco(
                    item.valor
                );

            total +=
                isNaN(valor)
                    ? 0
                    : valor;


            const li =
                document.createElement("li");


            li.innerHTML = `

                ${item.nome} -
                ${formatarPreco(valor)}

                <button
                    class="botao-remover"
                    onclick="removerItem(${index})"
                >
                    Remover
                </button>

            `;


            lista.appendChild(li);

        }
    );


    // TOTAL

    if (totalCarrinho) {

        totalCarrinho.textContent =
            "Total: R$ " +
            total
                .toFixed(2)
                .replace(".", ",");

    }

}


// ==========================
// FINALIZAR PEDIDO
// ==========================

function finalizarPedido() {

    const nomeCliente =
        document.getElementById(
            "nomeCliente"
        );


    if (carrinho.length === 0) {

        alert(
            "Seu carrinho está vazio."
        );

        return;
    }


    if (
        !nomeCliente ||
        nomeCliente.value.trim() === ""
    ) {

        alert(
            "Digite seu nome antes de finalizar."
        );

        return;
    }


    let mensagem =
        `Olá, meu nome é ${nomeCliente.value}. Quero fazer o pedido:\n\n`;

    let total = 0;


    carrinho.forEach(
        (item) => {

            const valor =
                converterPreco(
                    item.valor
                );

            total +=
                isNaN(valor)
                    ? 0
                    : valor;


            mensagem +=
                `- ${item.nome} - ${formatarPreco(valor)}\n`;

        }
    );


    mensagem +=
        `\nTotal: R$ ${total.toFixed(2).replace(".", ",")}`;


    const numero =
        "5592984726983";


    const link =
        `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


    window.open(
        link,
        "_blank"
    );

}


// ==========================
// ABRIR CARRINHO
// ==========================

function abrirCarrinho() {

    const carrinhoElemento =
        document.getElementById(
            "carrinho"
        );


    if (carrinhoElemento) {

        carrinhoElemento.classList.add(
            "aberto"
        );

    }

}


// ==========================
// FECHAR CARRINHO
// ==========================

function fecharCarrinho() {

    const carrinhoElemento =
        document.getElementById(
            "carrinho"
        );


    if (carrinhoElemento) {

        carrinhoElemento.classList.remove(
            "aberto"
        );

    }

}


// ==========================
// MENU CATEGORIAS
// ==========================

function abrirCategorias() {

    const menu =
        document.getElementById(
            "menuCategorias"
        );


    if (menu) {

        menu.classList.add(
            "aberto"
        );

    }

}


function fecharCategorias() {

    const menu =
        document.getElementById(
            "menuCategorias"
        );


    if (menu) {

        menu.classList.remove(
            "aberto"
        );

    }

}


// ==========================
// TROCAR FOTO
// ==========================

function trocarFoto(novaFoto) {

    const foto =
        document.getElementById(
            "fotoPrincipal"
        );


    if (foto) {

        foto.src =
            novaFoto;

    }

}


// ==========================
// NOTIFICAÇÃO
// ==========================

function mostrarNotificacaoCarrinho() {

    const notificacao =
        document.getElementById(
            "notificacaoCarrinho"
        );


    if (!notificacao) {
        return;
    }


    notificacao.textContent =
        "Produto adicionado ao carrinho!";


    notificacao.classList.add(
        "aparecer"
    );


    setTimeout(
        () => {

            notificacao.classList.remove(
                "aparecer"
            );

        },
        1800
    );

}


// ==========================
// PESQUISA DE PRODUTO
// ==========================

function pesquisarProduto() {

    const campo =
        document.getElementById(
            "pesquisaProduto"
        );

    const resultado =
        document.getElementById(
            "resultadoPesquisa"
        );


    if (
        !campo ||
        !resultado ||
        typeof produtos === "undefined"
    ) {

        return;

    }


    const texto =
        campo.value.toLowerCase();


    resultado.innerHTML = "";


    if (texto.trim() === "") {
        return;
    }


    const encontrados =
        Object.entries(produtos)
            .filter(
                ([id, p]) =>
                    p.nome
                        .toLowerCase()
                        .includes(texto)
            );


    encontrados.forEach(
        ([id, p]) => {

            resultado.innerHTML += `

                <a href="produto.html?id=${id}">
                    ${p.nome}
                </a>

            `;

        }
    );

}


// ==========================
// LIMPAR PESQUISA
// ==========================

function limparPesquisa() {

    const campo =
        document.getElementById(
            "pesquisaProduto"
        );

    const resultado =
        document.getElementById(
            "resultadoPesquisa"
        );


    if (campo) {

        campo.value = "";

    }


    if (resultado) {

        resultado.innerHTML = "";

    }

}


// ==========================
// PESQUISA POR CATEGORIA
// ==========================

function pesquisarCategoria() {

    const caixa =
        document.querySelector(
            ".busca-categoria"
        );

    const campo =
        document.getElementById(
            "buscarCategoria"
        );


    if (!campo) {
        return;
    }


    if (caixa) {

        caixa.classList.toggle(
            "tem-texto",
            campo.value.trim() !== ""
        );

    }


    document
        .querySelectorAll(".produto")
        .forEach(
            (produto) => {

                const nome =
                    produto
                        .querySelector("h3")
                        ?.innerText
                        .toLowerCase() || "";


                produto.style.display =
                    nome.includes(
                        campo.value.toLowerCase()
                    )
                        ? ""
                        : "none";

            }
        );

}


// ==========================
// LIMPAR BUSCA CATEGORIA
// ==========================

function limparBuscaCategoria() {

    const campo =
        document.getElementById(
            "buscarCategoria"
        );


    if (!campo) {
        return;
    }


    campo.value = "";

    pesquisarCategoria();

    campo.focus();

}


// ==========================
// CARREGAR PRODUTOS
// ==========================

function carregarProdutos() {

    const lista =
        document.getElementById(
            "listaProdutos"
        );


    if (!lista) {
        return;
    }


    lista.innerHTML = "";


    Object.entries(produtos)
        .forEach(
            ([id, p]) => {


                if (
                    typeof categoriaPagina !==
                        "undefined" &&
                    p.categoria !==
                        categoriaPagina
                ) {

                    return;

                }


                lista.innerHTML += `

                    <div class="produto">

                        <a
                            href="produto.html?id=${id}"
                            class="link-produto"
                        >

                            <img
                                src="${p.imagem}"
                                alt="${p.nome}"
                            >

                            <h3>
                                ${p.nome}
                            </h3>

                            <p>
                                ${formatarPreco(p.preco)}
                            </p>

                        </a>


                        <button
                            onclick="adicionarCarrinho('${p.nome}','${p.preco}')"
                        >
                            Adicionar ao carrinho
                        </button>

                    </div>

                `;

            }
        );

}


// ==========================
// IDENTIFICAR PÁGINA
// ==========================

const pagina =
    window.location.pathname
        .split("/")
        .pop();


switch (pagina) {

    case "bermudas.html":

        carregarProdutos();

        break;


    case "camisa-dryfit.html":

        carregarProdutos();

        break;


    case "conjunto-fitness.html":

        carregarProdutos();

        break;


    case "macaquinho.html":

        carregarProdutos();

        break;


    default:

        carregarProdutos();

        break;

}


// ==========================
// ATUALIZAR CARRINHO AO ABRIR
// ==========================

atualizarCarrinho();

// =========================================
// CORRIGIR CAMPO DO NOME NO CELULAR
// =========================================

const campoNome =
    document.getElementById("nomeCliente");

if (campoNome) {

    campoNome.addEventListener(
        "focus",
        function () {

            setTimeout(() => {

                this.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 300);

        }
    );

}
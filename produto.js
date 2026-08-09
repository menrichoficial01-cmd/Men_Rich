// ==========================
// MEN RICH - PRODUTO
// ==========================

const id = new URLSearchParams(window.location.search).get("id");

fetch("dados/produtos.json")
    .then(response => {

        if (!response.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        return response.json();

    })
    .then(produtos => {

        const produto = produtos[id];

        if (!produto) {

            document.body.innerHTML = `
                <h1 style="text-align:center;margin-top:50px;">
                    Produto não encontrado.
                </h1>
            `;

            return;
        }

        // ==========================
        // INFORMAÇÕES DO PRODUTO
        // ==========================

        document.getElementById("produtoNome").textContent =
            produto.nome;

        const precoNumerico =
            typeof produto.preco === "number"
                ? produto.preco
                : Number(
                    String(produto.preco)
                       .replace("R$", "")
                       .replace(/\./g, "")
                       .replace(",", ".")
                       .trim()
            );

document.getElementById("produtoPreco").textContent =
    "R$ " + precoNumerico
        .toFixed(2)
        .replace(".", ",");

        document.getElementById("produtoImagem").src =
            produto.imagem;

        document.getElementById("produtoImagem").alt =
            produto.nome;

        document.getElementById("produtoDescricao").textContent =
            produto.descricao || "";


        // ==========================
        // MINIATURAS
        // ==========================

        const miniaturas =
            document.getElementById("produtoMiniaturas");

        miniaturas.innerHTML = "";

        const fotos =
            produto.miniaturas || [produto.imagem];

        fotos.forEach((foto) => {

            const img = document.createElement("img");

            img.src = foto;
            img.alt = produto.nome;

            img.onclick = () => {

                document.getElementById("produtoImagem").src =
                    foto;

            };

            miniaturas.appendChild(img);

        });


        // ==========================
        // ADICIONAR AO CARRINHO
        // ==========================

        const botaoAdicionar =
            document.getElementById("botaoAdicionarProduto");

        if (botaoAdicionar) {

            botaoAdicionar.onclick = function () {

                adicionarCarrinho(
                    produto.nome,
                    precoNumerico
                );

            };

        }

        // ==========================
// SUGESTÕES
// ==========================

const sugestoes =
    document.getElementById("sugestoesProdutos");

if (sugestoes) {

    sugestoes.innerHTML = "";

    Object.entries(produtos).forEach(
        ([produtoId, outroProduto]) => {

            // Não mostrar o produto atual
            if (produtoId === id) {
                return;
            }

            // Mostrar somente produtos da mesma categoria
            if (
                outroProduto.categoria !==
                produto.categoria
            ) {
                return;
            }

            const card =
                document.createElement("div");

            card.className = "produto";

            card.innerHTML = `
                <img
                    src="${outroProduto.imagem}"
                    alt="${outroProduto.nome}"
                >

                <h3>
                    ${outroProduto.nome}
                </h3>

                <p>
                    ${outroProduto.preco}
                </p>

                <button type="button">
                    Ver produto
                </button>
            `;

            card.querySelector("button").onclick =
                function (event) {

                    event.stopPropagation();

                    window.location.href =
                        "produto.html?id=" +
                        encodeURIComponent(produtoId);

                };

            sugestoes.appendChild(card);

        }
    );

}

    })
    .catch(erro => {

        console.error("Erro ao carregar produto:", erro);

    });
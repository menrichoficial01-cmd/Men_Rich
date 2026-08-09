// =======================================
// MEN RICH - Banco de Produtos JSON
// =======================================

let produtos = {};

fetch("dados/produtos.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        return response.json();
    })
    .then(dados => {

        produtos = dados || {};

        // Atualiza a página
        if (typeof carregarProdutos === "function") {
            carregarProdutos();
        }

    })
    .catch(erro => {
        console.error("Erro ao carregar produtos:", erro);
    });
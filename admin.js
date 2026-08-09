// ===========================
// MEN RICH - PAINEL ADMIN
// ===========================

'use strict';

let produtos = {};

let categoriaAtual = "todos";


// ===========================
// CARREGAR PRODUTOS DO JSON
// ===========================

async function carregarProdutos() {

    try {

        const resposta =
            await fetch("dados/produtos.json");

        if (!resposta.ok) {

            throw new Error(
                "Não foi possível carregar produtos.json"
            );

        }

        produtos =
            await resposta.json();

        render();

    } catch (erro) {

        console.error(
            "Erro ao carregar produtos:",
            erro
        );

        alert(
            "Não foi possível carregar o produtos.json."
        );

    }

}


// ===========================
// GERAR ID
// ===========================

function gerarId(nome) {

    return nome
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, "-");

}


// ===========================
// CONVERTER PREÇO
// ===========================

function converterPreco(preco) {

    if (typeof preco === "number") {

        return preco;

    }

    let valor =
        String(preco)
            .replace("R$", "")
            .trim();

    if (valor.includes(",")) {

        valor =
            valor
                .replace(/\./g, "")
                .replace(",", ".");

    }

    return Number(valor);

}


// ===========================
// FORMATAR PREÇO
// ===========================

function formatarPreco(preco) {

    const valor =
        converterPreco(preco);

    if (isNaN(valor)) {

        return "R$ 0,00";

    }

    return "R$ " +
        valor
            .toFixed(2)
            .replace(".", ",");

}


// ===========================
// SALVAR PRODUTO
// ===========================

function salvarProduto() {

    const nome =
        document
            .getElementById("nome")
            .value
            .trim();


    const preco =
        document
            .getElementById("preco")
            .value
            .trim();


    const categoria =
        document
            .getElementById("categoria")
            .value;


    const imagem =
        document
            .getElementById("imagem")
            .value
            .trim();


    const descricao =
        document
            .getElementById("descricao")
            .value
            .trim();


    const miniaturas =
        document
            .getElementById("miniaturas")
            .value
            .split("\n")
            .map(
                img => img.trim()
            )
            .filter(
                img => img !== ""
            );


    // ==========================
    // VALIDAR
    // ==========================

    if (!nome || !preco || !imagem) {

        alert(
            "Preencha Nome, Preço e Imagem."
        );

        return;

    }


    const valor =
        converterPreco(preco);


    if (isNaN(valor)) {

        alert(
            "Digite um preço válido."
        );

        return;

    }


    // ==========================
    // GERAR ID
    // ==========================

    let id =
        gerarId(nome);


    // Evita substituir produto existente

    if (produtos[id]) {

        let contador = 2;

        while (
            produtos[id + "-" + contador]
        ) {

            contador++;

        }

        id =
            id + "-" + contador;

    }


    // ==========================
    // CRIAR PRODUTO
    // ==========================

    produtos[id] = {

        nome: nome,

        preco:
            formatarPreco(valor),

        categoria:
            categoria,

        imagem:
            imagem,

        descricao:
            descricao,

        miniaturas:
            miniaturas.length > 0
                ? miniaturas
                : [imagem]

    };


    // ==========================
    // ATUALIZAR TELA
    // ==========================

    render();

    limparFormulario();

    gerarJSON();

    alert(
        "Produto criado!\n\n" +
        "Agora copie o JSON gerado e atualize o seu produtos.json."
    );

}


// ===========================
// LIMPAR FORMULÁRIO
// ===========================

function limparFormulario() {

    document.getElementById(
        "nome"
    ).value = "";


    document.getElementById(
        "preco"
    ).value = "";


    document.getElementById(
        "imagem"
    ).value = "";


    document.getElementById(
        "descricao"
    ).value = "";


    document.getElementById(
        "miniaturas"
    ).value = "";


    document.getElementById(
        "categoria"
    ).selectedIndex = 0;

}


// ===========================
// REMOVER PRODUTO
// ===========================

function remover(id) {

    if (
        !confirm(
            "Deseja excluir este produto?"
        )
    ) {

        return;

    }


    delete produtos[id];

    render();

    gerarJSON();

}


// ===========================
// FILTRAR CATEGORIA
// ===========================

function mostrar(categoria) {

    categoriaAtual =
        categoria;

    render();

}


// ===========================
// RENDERIZAR PRODUTOS
// ===========================

function render() {

    const lista =
        document.getElementById(
            "listaProdutos"
        );


    const contador =
        document.getElementById(
            "contador"
        );


    if (!lista) {

        return;

    }


    lista.innerHTML = "";


    let quantidade = 0;


    Object.entries(produtos)
        .forEach(
            ([id, produto]) => {


                if (
                    categoriaAtual !== "todos" &&
                    produto.categoria !==
                        categoriaAtual
                ) {

                    return;

                }


                quantidade++;


                lista.innerHTML += `

                    <div class="card-admin">

                        <img
                            src="${produto.imagem}"
                            alt="${produto.nome}"
                        >

                        <h3>
                            ${produto.nome}
                        </h3>

                        <p>
                            ${formatarPreco(
                                produto.preco
                            )}
                        </p>

                        <small>
                            ${produto.categoria}
                        </small>

                        <div class="botoes">

                            <button
                                onclick="editarProduto('${id}')"
                            >
                                Editar
                            </button>

                            <button
                                onclick="remover('${id}')"
                            >
                                Excluir
                            </button>

                        </div>

                    </div>

                `;

            }
        );


    if (contador) {

        contador.textContent =
            quantidade +
            " produto(s)";

    }

}


// ===========================
// GERAR JSON
// ===========================

function gerarJSON() {

    const antigo =
        document.getElementById(
            "jsonGerado"
        );


    if (antigo) {

        antigo.remove();

    }


    const caixa =
        document.createElement(
            "div"
        );


    caixa.id =
        "jsonGerado";


    caixa.style.marginTop =
        "30px";


    caixa.innerHTML = `

        <h2>
            JSON dos produtos
        </h2>

        <textarea
            id="codigoJSON"
            readonly
            style="
                width:100%;
                min-height:400px;
                font-family:monospace;
            "
        ></textarea>

        <button
            onclick="copiarJSON()"
        >
            Copiar JSON
        </button>

    `;


    document.body.appendChild(
        caixa
    );


    document.getElementById(
        "codigoJSON"
    ).value =
        JSON.stringify(
            produtos,
            null,
            4
        );

}


// ===========================
// COPIAR JSON
// ===========================

function copiarJSON() {

    const campo =
        document.getElementById(
            "codigoJSON"
        );


    if (!campo) {

        return;

    }


    navigator.clipboard
        .writeText(
            campo.value
        )
        .then(
            () => {

                alert(
                    "JSON copiado!"
                );

            }
        )
        .catch(
            () => {

                campo.select();

                document.execCommand(
                    "copy"
                );

                alert(
                    "JSON copiado!"
                );

            }
        );

}


// ===========================
// INICIAR ADMIN
// ===========================

carregarProdutos();

// ===========================
// EDITAR PRODUTO
// ===========================

function editarProduto(id) {

    const produto = produtos[id];

    if (!produto) {

        alert("Produto não encontrado.");

        return;

    }

    document.getElementById("nome").value =
        produto.nome || "";

    document.getElementById("preco").value =
        produto.preco || "";

    document.getElementById("categoria").value =
        produto.categoria || "bermudas";

    document.getElementById("imagem").value =
        produto.imagem || "";

    document.getElementById("descricao").innerHTML =
        produto.descricao || "";

    document.getElementById("miniaturas").value =
        (produto.miniaturas || []).join("\n");


    // Guarda qual produto está sendo editado

    document.getElementById("nome").dataset.editando =
        id;


    // Muda o texto do botão

    const botao =
        document.querySelector(
            ".form-admin button"
        );

    if (botao) {

        botao.textContent =
            "Salvar Alterações";

        botao.onclick =
            salvarEdicao;

    }


    // Volta para o topo

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ===========================
// SALVAR EDIÇÃO
// ===========================

function salvarEdicao() {

    const nome =
        document.getElementById("nome")
            .value
            .trim();

    const preco =
        document.getElementById("preco")
            .value
            .trim();

    const categoria =
        document.getElementById("categoria")
            .value;

    const imagem =
        document.getElementById("imagem")
            .value
            .trim();

    const descricao =
        document.getElementById("descricao")
            .value
            .trim();

    const miniaturas =
        document.getElementById("miniaturas")
            .value
            .split("\n")
            .map(img => img.trim())
            .filter(img => img !== "");


    const campoNome =
        document.getElementById("nome");

    const id =
        campoNome.dataset.editando;


    if (!nome || !preco || !imagem) {

        alert(
            "Preencha Nome, Preço e Imagem."
        );

        return;

    }


    const valor =
        converterPreco(preco);


    if (isNaN(valor)) {

        alert(
            "Digite um preço válido."
        );

        return;

    }


    if (!produtos[id]) {

        alert(
            "Produto não encontrado."
        );

        return;

    }


    // Mantém o mesmo ID

    produtos[id] = {

        nome: nome,

        preco:
            formatarPreco(valor),

        categoria:
            categoria,

        imagem:
            imagem,

        descricao:
            descricao,

        miniaturas:
            miniaturas.length > 0
                ? miniaturas
                : [imagem]

    };


    // Atualiza a tela

    render();

    gerarJSON();

    limparFormulario();


    // Volta o botão para adicionar

    const botao =
        document.querySelector(
            ".form-admin button"
        );

    if (botao) {

        botao.textContent =
            "Adicionar Produto";

        botao.onclick =
            salvarProduto;

    }


    delete campoNome.dataset.editando;


    alert(
        "Produto alterado com sucesso!"
    );

}
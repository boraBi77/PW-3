import {
    getSelecoes,
    postSelecao,
    deleteSelecao,
    getSelecao,
    putSelecao
} from "../../services/selecoes.service.js";

const lista = document.getElementById("lista-selecoes");
const form = document.getElementById("form-selecao");

let editandoId = null;

async function carregarSelecoes() {
    const selecoes = await getSelecoes();
    renderSelecoes(selecoes);
}

function renderSelecoes(selecoes) {
    lista.innerHTML = "";

    selecoes.forEach(selecao => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${selecao.logo}">
            <h3>${selecao.nome}</h3>
            <p>Grupo ${selecao.grupo}</p>

            <a href="../jogadores/index.html?id=${selecao.id}" class="btn-ver">
              Ver jogadores
            </a>

            <button class="btn-editar" data-id="${selecao.id}">Editar</button>
            <button class="btn-excluir" data-id="${selecao.id}">Excluir</button>
        `;

        lista.appendChild(card);
    });

    document.querySelectorAll(".btn-excluir").forEach(btn => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            if (confirm("Deseja excluir?")) {
                await deleteSelecao(id);
                carregarSelecoes();
            }
        });
    });

    document.querySelectorAll(".btn-editar").forEach(btn => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            const selecao = await getSelecao(id);

            document.getElementById("nome").value = selecao.nome;
            document.getElementById("grupo").value = selecao.grupo;
            document.getElementById("logo").value = selecao.logo;

            editandoId = id;
        });
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const selecao = {
        nome: document.getElementById("nome").value,
        grupo: document.getElementById("grupo").value,
        logo: document.getElementById("logo").value,
        jogadores: []
    };

    if (editandoId) {
        const antiga = await getSelecao(editandoId);
        selecao.jogadores = antiga.jogadores;

        await putSelecao(editandoId, selecao);
        editandoId = null;
    } else {
        await postSelecao(selecao);
    }

    form.reset();
    carregarSelecoes();
});

carregarSelecoes();
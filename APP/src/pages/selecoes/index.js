import {
    getSelecoes,
    postSelecao,
    deleteSelecao,
    getSelecao,
    putSelecao
} from "../../services/selecoes.service.js";

import { criarCardSelecao } from "../../components/cardSelecao.js";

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
            <div class="card-info">
                <img src="${selecao.logo}">
                
                <div class="card-text">
                    <h3>${selecao.nome}</h3>
                    <p>Grupo ${selecao.grupo}</p>
                </div>
            </div>

            <a href="../jogadores/index.html" class="btn-ver">
                Ver jogadores
            </a>
        `;

        lista.appendChild(card);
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
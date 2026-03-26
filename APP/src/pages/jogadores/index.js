import { getSelecoes } from "../../services/selecoes.service.js";

const lista = document.getElementById("lista");

async function carregar() {
    try {
        const selecoes = await getSelecoes();

        lista.innerHTML = "";

        const fragment = document.createDocumentFragment();

        selecoes.forEach(selecao => {

            if (!selecao.jogadores) return;

            selecao.jogadores.forEach(jogador => {

    if (typeof jogador === "string") {
        jogador = {
            nome: jogador,
            posicao: "Não informado",
            foto: "https://via.placeholder.com/80"
        };
    }

    if (!jogador || !jogador.nome) return;

    const card = document.createElement("div");
    card.classList.add("card-jogador");

    card.innerHTML = `
        <img src="${jogador.foto || 'https://via.placeholder.com/80'}">
        <div>
            <h3>${jogador.nome}</h3>
            <p>${jogador.posicao || 'Sem posição'}</p>
            <span>${selecao.nome}</span>
        </div>
    `;

    fragment.appendChild(card);
});
        });

        lista.appendChild(fragment);

    } catch (erro) {
        console.error("Erro ao carregar jogadores:", erro);
        lista.innerHTML = "<p>Erro ao carregar jogadores</p>";
    }
}

carregar();
export function criarCardSelecao(selecao) {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${selecao.logo}">
        <h3>${selecao.nome}</h3>
        <p>Grupo ${selecao.grupo}</p>

        <a href="../jogadores/index.html" class="btn-ver">
            Ver jogadores
        </a>

        <a href="../jogadores/add.html?id=${selecao.id}" class="btn-add">
            + Jogador
        </a>

        <button class="btn-editar" data-id="${selecao.id}">Editar</button>
        <button class="btn-excluir" data-id="${selecao.id}">Excluir</button>
    `;

    return card;
}
import {
    getSelecoes,
    getSelecao,
    putSelecao
} from "../../services/selecoes.service.js";

const select = document.getElementById("selecao");
const form = document.getElementById("form");

async function carregarSelecoes() {
    const selecoes = await getSelecoes();

    selecoes.forEach(s => {
        const option = document.createElement("option");
        option.value = s.id;
        option.textContent = s.nome;
        select.appendChild(option);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = select.value;

    const selecao = await getSelecao(id);

    const jogador = {
        nome: document.getElementById("nome").value,
        posicao: document.getElementById("posicao").value,
        foto: document.getElementById("foto").value
    };

    selecao.jogadores.push(jogador);

    await putSelecao(id, selecao);

    alert("Jogador adicionado!");
    form.reset();
});

carregarSelecoes();
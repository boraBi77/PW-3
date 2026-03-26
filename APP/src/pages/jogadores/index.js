import { getSelecao, putSelecao } from "../../services/selecoes.service.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const lista = document.getElementById("lista-jogadores");
const titulo = document.getElementById("nome-selecao");
const form = document.getElementById("form-jogador");

async function carregar() {
    const selecao = await getSelecao(id);

    titulo.textContent = selecao.nome;

    lista.innerHTML = "";

    selecao.jogadores.forEach((jogador, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${jogador}
            <button class="remover" data-index="${index}">X</button>
        `;

        lista.appendChild(li);
    });

    document.querySelectorAll(".remover").forEach(btn => {
        btn.addEventListener("click", async () => {
            const index = btn.dataset.index;

            const selecao = await getSelecao(id);

            selecao.jogadores.splice(index, 1);

            await putSelecao(id, selecao);

            carregar();
        });
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const input = document.getElementById("novo-jogador");

    const selecao = await getSelecao(id);

    selecao.jogadores.push(input.value);

    await putSelecao(id, selecao);

    form.reset();

    carregar();
});

carregar();
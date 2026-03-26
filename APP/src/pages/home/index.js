const menu = document.getElementById("menu");

const paginas = [
    {
        titulo: "Gerenciar Seleções",
        desc: "Cadastrar e editar seleções",
        link: "../selecoes/index.html"
    },
    {
        titulo: "Ver Jogadores",
        desc: "Lista de todos jogadores",
        link: "../jogadores/index.html"
    }
];

paginas.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h2>${p.titulo}</h2>
        <p>${p.desc}</p>
    `;

    card.addEventListener("click", () => {
        window.location.href = p.link;
    });

    menu.appendChild(card);
});
// MENU PARA CELULAR

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        const aberto = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", aberto);
        menuToggle.textContent = aberto ? "✕" : "☰";
    });

    // FECHAR MENU AO CLICAR EM UM LINK
    const linksMenu = document.querySelectorAll(".nav a");

    linksMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

    // DESTAQUE DO LINK DA SEÇÃO ATUAL
    const secoes = document.querySelectorAll("main section[id]");

    window.addEventListener("scroll", function () {
        let secaoAtual = "";

        secoes.forEach(function (secao) {
            const topo = secao.offsetTop - 120;
            const altura = secao.offsetHeight;

            if (window.scrollY >= topo && window.scrollY < topo + altura) {
                secaoAtual = secao.getAttribute("id");
            }
        });

        linksMenu.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + secaoAtual) {
                link.classList.add("active");
            }
        });
    });
}


// ANIMAÇÃO DAS SEÇÕES AO APARECER NA TELA

const elementos = document.querySelectorAll(
    ".section-heading, .function-card, .tree-card, .interview-item, .importance-highlight"
);

elementos.forEach(function (elemento) {
    elemento.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(function (elemento) {
        observador.observe(elemento);
    });
} else {
    elementos.forEach(function (elemento) {
        elemento.classList.add("visible");
    });
}
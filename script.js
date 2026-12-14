
/* =========================
   PROJECT ETERNAL SCRIPT
   ========================= */


/* =========================
   BACKGROUND SLIDESHOW
   ========================= */

const hero = document.querySelector(".hero") ||
             document.querySelector(".background");

const imagens = [
    "background 3.jpeg",
];

let imagemAtual = 0;


/* CARREGAR IMAGENS */

imagens.forEach((src) => {

    const imagem = new Image();

    imagem.src = src;

});


/* TROCAR BACKGROUND */

function trocarBackground() {

    if (!hero || imagens.length < 2) return;

    imagemAtual = (imagemAtual + 1) % imagens.length;

    const proximaImagem = new Image();

    proximaImagem.onload = () => {

        hero.style.backgroundImage =
            `url("${imagens[imagemAtual]}")`;

    };

    proximaImagem.src = imagens[imagemAtual];

}


/* BACKGROUND INICIAL */

if (hero && imagens.length > 0) {

    hero.style.backgroundImage =
        `url("${imagens[imagemAtual]}")`;

}


/* TROCA AUTOMÁTICA */

if (hero && imagens.length > 1) {

    window.setInterval(trocarBackground, 5000);

}


/* =========================
   DOWNLOAD BUTTON
   ========================= */

const button = document.querySelector("#downloadButton");


/* MOUSE MOVEMENT */

if (button) {

    const movimentoPermitido = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (movimentoPermitido.matches) {

        button.addEventListener("pointermove", (event) => {

            const rect = button.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centroX = rect.width / 2;
            const centroY = rect.height / 2;

            /* MAGNETIC EFFECT */

            const moveX = (x - centroX) * 0.035;
            const moveY = (y - centroY) * 0.035 - 2;

            button.style.setProperty("--move-x", `${moveX}px`);
            button.style.setProperty("--move-y", `${moveY}px`);

            /* DYNAMIC SHINE */

            const shinePosition = (x / rect.width) * 200 - 100;

            button.style.setProperty(
                "--shine-position",
                `${shinePosition}%`
            );

        });


        /* RESET WHEN MOUSE LEAVES */

        button.addEventListener("pointerleave", () => {

            button.style.setProperty("--move-x", "0px");
            button.style.setProperty("--move-y", "0px");

            button.style.setProperty(
                "--shine-position",
                "-120%"
            );

        });

    }


    /* CLICK ANIMATION */

    button.addEventListener("click", () => {

        button.classList.add("is-clicked");
        button.classList.add("clicked");

        setTimeout(() => {

            button.classList.remove("is-clicked");
            button.classList.remove("clicked");

        }, 150);

    });

}


/* =========================
   ETERNAL DOWNLOAD COUNTER
   ========================= */

const API_URL = "https://SEU-BACKEND.onrender.com";

const downloadLinks = document.querySelectorAll(
    'a[href*="gofile.io/d/lO0iXfdH"]'
);

downloadLinks.forEach((link) => {

    link.addEventListener("click", () => {

        fetch(`${API_URL}/api/download`, {
            method: "POST",
            keepalive: true
        }).catch((error) => {
            console.error(
                "Could not register download:",
                error
            );
        });

    });

});

window.addEventListener("DOMContentLoaded", () => {

    const startScreen = document.getElementById("startScreen");
    const musica = document.getElementById("musica");

    startScreen.addEventListener("click", () => {

        // quitar pantalla inicial
        startScreen.style.display = "none";

        // activar música
        const musica = document.getElementById("musica");

        startScreen.addEventListener("click", () => {

            startScreen.style.display = "none";

            musica.currentTime = 0;

            let playPromise = musica.play();

            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log("Audio reproduciendo");
                    })
                    .catch((error) => {
                        console.log("Error de audio:", error);
                    });
            }

        });

        // reiniciar flores
        document.querySelectorAll(".flor").forEach(flor => {
            flor.style.animation = "none";
            flor.offsetHeight;
            flor.style.animation = "";
        });

        // reiniciar título
        const titulo = document.querySelector("h1");
        titulo.style.animation = "none";
        titulo.offsetHeight;
        titulo.style.animation = "escribir 2s steps(14) forwards";

        // reiniciar párrafo
        const parrafo = document.querySelector("p");
        parrafo.style.opacity = "0";
        parrafo.style.animation = "aparecerMensaje 1s ease forwards";
        parrafo.style.animationDelay = "1s";

    });

});

const contenedor = document.getElementById("lluvia-flores");

function crearFlor() {
    const flor = document.createElement("div");
    flor.classList.add("flor-cayendo");

    // emoji de flor
    flor.innerText = "🌸";

    // posición aleatoria
    flor.style.left = Math.random() * 100 + "vw";

    // tamaño aleatorio
    const size = Math.random() * 20 + 15;
    flor.style.fontSize = size + "px";

    // duración aleatoria
    const duracion = Math.random() * 3 + 3;
    flor.style.animationDuration = duracion + "s";

    contenedor.appendChild(flor);

    // eliminar después de caer
    setTimeout(() => {
        flor.remove();
    }, duracion * 1000);
}

// generar flores continuamente
setInterval(crearFlor, 300);
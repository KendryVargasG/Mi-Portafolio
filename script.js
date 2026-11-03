/* =========================================
   ELEMENTOS DEL DOM
========================================= */

const speech = document.getElementById("speech");
const luna = document.querySelector(".luna");
const secciones = document.querySelectorAll(".section");

/* =========================================
   MENSAJES POR SECCIÓN
========================================= */

window.addEventListener("sc*oll", () => {

    secciones.forEa*h((seccion) => {

        const to* = seccion.offsetTop;
        cons* height = seccion.offsetHeight;

 *      if (
            window.scro*lY >= top - 300 &&
            win*ow.scrollY < top + height - 300
  *     ) {

            switch (secc*on.id) {

                case "ac*rcademi":

                    spe*ch.textContent =
                 *  "Aquí conocerás mi trayectoria p*ofesional 💙";

                  * break;

                case "hab*lidades":

                    speech.textContent =
                    "Estas son las tecnologías que domino ⚡";

                    break;

                case "proyectos":

                    speech.textContent =
                    "¡Mira mis proyectos favoritos! 🚀";

                    break;

                case "contacto":

                    speech.textContent =
                    "¿Conectamos? Estaré feliz de hablar contigo 📧";

                    break;

            }
        }
    });
});

/* =========================================
   FRASES INTERACTIVAS DE LUNA
========================================= */

const frases = [

    "Mi tecnología favorita es Java ☕",

    "También tengo experiencia en Electrónica Industrial ⚡",

    "Me encanta desarrollar soluciones reales 🚀",

    "¿Ya viste mis proyectos? 👀",

    "Gracias por visitar mi portafolio 💙"

];

let indiceFrase = 0;

/* =========================================
   LUNA REACCIONA AL HACER CLICK
========================================= */

luna.addEventListener("click", () => {

    speech.textContent = frases[indiceFrase];

    indiceFrase++;

    if (indiceFrase >= frases.length) {

        indiceFrase = 0;

    }

    /* Animación de reacción */

    luna.style.transform = "scale(1.1)";

    setTimeout(() => {

        luna.style.transform = "scale(1)";

    }, 200);

});

/* =========================================
   MENSAJE AL PASAR SOBRE PROYECTOS
========================================= */

const btnProyectos = document.getElementById("btnProyectos");

if (btnProyectos) {

    btnProyectos.addEventListener("mouseenter", () => {

        speech.textContent =
        "¡Te mostraré mis mejores proyectos! 🚀";

    });

}

/* =========================================
   LUNA ACOMPAÑA EL SCROLL
========================================= */

window.addEventListener(*scroll", () => {

    if (window.s*rollY > 700) {

        luna.class*ist.add("luna-fixed");

    } else*{

        luna.classList.remove("*una-fixed");

    }

});
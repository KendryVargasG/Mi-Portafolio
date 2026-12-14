import { knowledge } from './pulso-knowledge.js';

import {
    PulsoStates,
    setState,
    restState
} from './pulso-state.js';

import {
    goToSection
} from './pulso-navigation.js';


// Opciones del menú principal

const mainOptions = [
    ["about", "Conocer a Kendry Y. Vargas Gaviria"],
    ["projects", "Explorar Proyectos"],
    ["skills", "Ver Habilidades"],
    ["contact", "Contacto"]
];


// Opciones de proyectos

const projectOptions = [
    ["coliber", "📚 COLIBER"],
    ["lunaria", "🌙 LUNARIA"],
    ["sidein", "🔥 SIDEIN"]
];


// Secciones del portafolio

const sections = {
    about: "sobre-mi",
    projects: "proyectos",
    skills: "habilidades",
    contact: "contacto",
    coliber: "coliber",
    lunaria: "lunaria",
    sidein: "sidein"
};


export function initUI() {

    const avatar =
        document.querySelector("#pulso-avatar");

    const panel =
        document.querySelector("#pulso-panel");

    const closeButton =
        document.querySelector("#pulso-close");

    const chat =
        document.querySelector("#pulso-chat");


    if (!avatar || !panel || !chat) return;


    // Crear opciones de navegación

    const createOptions = (options) => {

        const buttons = options.map(([topic, label]) => {

            return `
                <button
                    type="button"
                    class="pulso-option"
                    data-topic="${topic}">

                    ${label}

                </button>
            `;

        }).join("");


        return `
            <div class="pulso-options">

                ${buttons}

            </div>
        `;

    };


    // Agregar contenido al chat

    const addBlock = (html) => {

        chat.insertAdjacentHTML("beforeend", html);

        return chat.lastElementChild;

    };


    const setOpen = (open) => {

        panel.classList.toggle("active", open);

        avatar.setAttribute("aria-expanded", String(open));

        // Estado: Escuchando o en reposo
        setState(restState());

    };


    const close = () => {

        setOpen(false);

        avatar.focus();

    };


    // Mostrar respuestas de PULSO

    const showAnswer = (topic) => {

        const section = sections[topic];

        const sectionExists =
            section && document.getElementById(section);


        const navigationButton = sectionExists ? `

            <button
                type="button"
                class="pulso-option pulso-go"
                data-section="${section}">

                Ver en la página

            </button>

        ` : "";


        const response = addBlock(`

            <div class="pulso-message">

                ${knowledge[topic]}

                ${navigationButton}

            </div>

        `);


        // Respuesta: Proyectos

        if (topic === "projects") {

            addBlock(createOptions(projectOptions));

        }


        // Volver al menú

        addBlock(createOptions([
            ["menu", "Volver al menú"]
        ]));


        // Desplazamiento del chat

        chat.scrollTop +=
            response.getBoundingClientRect().top -
            chat.getBoundingClientRect().top -
            8;


        // Estado: Explicando

        setState(PulsoStates.EXPLAIN, 3000);

    };


    // Evita respuestas repetidas mientras PULSO piensa

    let isThinking = false;


    // Interacciones del chat

    chat.addEventListener("click", (e) => {

        const button = e.target.closest("button");

        if (!button || !chat.contains(button)) return;


        const {
            topic,
            section
        } = button.dataset;


        // Navegar a una sección

        if (section) {

            if (window.matchMedia("(max-width: 768px)").matches) {

                close();

            }

            goToSection(section);

            return;

        }


        // Volver al menú

        if (topic === "menu") {

            const menu = addBlock(
                createOptions(mainOptions)
            );

            menu.scrollIntoView({
                block: "nearest"
            });

            return;

        }


        // Mostrar respuesta seleccionada

        if (topic && Object.hasOwn(knowledge, topic)) {

            if (isThinking) return;

            isThinking = true;

            // Estado: Pensando 
            setState(PulsoStates.THINKING);

            setTimeout(() => {

                isThinking = false;

                showAnswer(topic);

            }, 500);

        }

    });


    avatar.addEventListener("click", () => {

        if (panel.classList.contains("active")) {

            close();

            return;

        }


        setOpen(true);

        closeButton?.focus();


        // Mensaje de bienvenida

        if (!chat.dataset.loaded) {

            addBlock(`

                <div class="pulso-message">

                    ¡Hola! Soy PULSO, tu guía en este espacio digital.

                    <br><br>

                    Estoy aquí para ayudarte a descubrir proyectos,
                    tecnologías y un poco más de mi creadora.

                    <br><br>

                    ¿Qué te gustaría explorar?

                </div>

            `);


            addBlock(createOptions(mainOptions));


            chat.dataset.loaded = "true";

        }

    });


    // Cerrar panel de conversación

    if (closeButton) {

        closeButton.addEventListener("click", close);

    }


    // Cerrar con Escape

    document.addEventListener("keydown", (e) => {

        if (
            e.key === "Escape" &&
            panel.classList.contains("active")
        ) {

            close();

        }

    });

}
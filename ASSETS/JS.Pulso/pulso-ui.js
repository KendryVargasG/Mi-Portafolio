import { knowledge } from './pulso-knowledge.js';

export function initUI() {

    const avatar =
        document.querySelector("#pulso-avatar");

    const panel =
        document.querySelector("#pulso-panel");

    const closeButton =
        document.querySelector("#pulso-close");

    const chat =
        document.querySelector("#pulso-chat");

    if (!avatar || !panel) return;


    const setOpen = (open) => {
        panel.classList.toggle("active", open);
        avatar.setAttribute("aria-expanded", String(open));
    };


    const close = () => {
        setOpen(false);
        avatar.focus();
    };


    avatar.addEventListener("click", () => {

        if (panel.classList.contains("active")) {
            close();
            return;
        }

        setOpen(true);
        closeButton?.focus();

        if (!chat.dataset.loaded) {

            chat.innerHTML = `

                <div class="pulso-message">

                    ¡Hola! Soy PULSO, tu guía en este espacio digital.

                    <br><br>

                    Estoy aquí para ayudarte a descubrir proyectos,
                    tecnologías y un poco más de mi creadora.

                    <br><br>

                    ¿Qué te gustaría explorar?

                </div>

                <div class="pulso-options">

                    <button type="button"
                        class="pulso-option"
                        id="about-kendry">

                        Conocer a Kendry Y. Vargas Gaviria

                    </button>

                    <button type="button"
                        class="pulso-option"
                        id="projects-button">

                        Explorar Proyectos

                    </button>

                    <button type="button"
                        class="pulso-option">

                        Ver Habilidades

                    </button>

                    <button type="button"
                        class="pulso-option">

                        Contacto

                    </button>

                </div>

            `;

            chat.dataset.loaded = "true";


            const aboutButton =
                document.querySelector("#about-kendry");

            const projectsButton =
                document.querySelector("#projects-button");


            // Respuesta: Sobre mí

            if (aboutButton) {

                aboutButton.addEventListener("click", () => {

                    const response =
                        document.createElement("div");

                    response.classList.add("pulso-message");

                    response.innerHTML =
                        knowledge.about;

                    chat.appendChild(response);

                });

            }


            // Respuesta: Proyectos

            if (projectsButton) {

                projectsButton.addEventListener("click", () => {

                    const response =
                        document.createElement("div");

                    response.classList.add("pulso-message");

                    response.innerHTML =
                        knowledge.projects;

                    chat.appendChild(response);


                    const projectOptions =
                        document.createElement("div");

                    projectOptions.classList.add("pulso-options");

                    projectOptions.innerHTML = `

                        <button type="button"
                            class="pulso-option"
                            id="project-coliber">

                            📚 COLIBER

                        </button>

                        <button type="button"
                            class="pulso-option"
                            id="project-lunaria">

                            🌙 LUNARIA

                        </button>

                        <button type="button"
                            class="pulso-option"
                            id="project-sidein">

                            🔥 SIDEIN

                        </button>

                    `;

                    chat.appendChild(projectOptions);


                    // Botón: COLIBER

                    const coliberButton =
                        document.querySelector("#project-coliber");


                    // Botón: LUNARIA

                    const lunariaButton =
                        document.querySelector("#project-lunaria");


                    // Botón: SIDEIN

                    const sideinButton =
                        document.querySelector("#project-sidein");


                    if (coliberButton) {

                        coliberButton.addEventListener("click", () => {

                            const response =
                                document.createElement("div");

                            response.classList.add("pulso-message");

                            response.innerHTML =
                                knowledge.coliber;

                            chat.appendChild(response);

                        });

                    }


                    if (lunariaButton) {

                        lunariaButton.addEventListener("click", () => {

                            const response =
                                document.createElement("div");

                            response.classList.add("pulso-message");

                            response.innerHTML =
                                knowledge.lunaria;

                            chat.appendChild(response);

                        });

                    }


                    if (sideinButton) {

                        sideinButton.addEventListener("click", () => {

                            const response =
                                document.createElement("div");

                            response.classList.add("pulso-message");

                            response.innerHTML =
                                knowledge.sidein;

                            chat.appendChild(response);

                        });

                    }

                });

            }

        }

    });


    // Cerrar panel de conversación

    if (closeButton) {

        closeButton.addEventListener("click", close);

    }


    // Cerrar con Escape

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && panel.classList.contains("active")) close();

    });

}
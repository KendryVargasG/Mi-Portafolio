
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


    // Abrir panel de conversación 

    avatar.addEventListener("click", () => {

        panel.classList.add("active");

        // Evita duplicar mensajes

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

                <button class="pulso-option">
                    Conocer a Kendry Y. Vargas Gaviria
                </button>

                <button class="pulso-option">
                    Explorar Proyectos
                </button>

                <button class="pulso-option">
                    Ver Habilidades
                </button>

                <button class="pulso-option">
                    Contacto
                </button>

            </div>

        `;
            chat.dataset.loaded = "true";

        }

    });

    // Cerrar panel de conversación

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            panel.classList.remove("active");

        });

    }

}


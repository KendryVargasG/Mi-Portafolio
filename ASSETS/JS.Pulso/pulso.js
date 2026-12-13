import {
    PulsoStates,
    setState
} from './pulso-state.js';

import {
    initUI
} from './pulso-ui.js';


// 01. Inicialización 

document.addEventListener("DOMContentLoaded", () => {

    initUI();

    const pulsoImage =
        document.querySelector("#pulso-avatar img");

    if (!pulsoImage) return;

    setTimeout(() => {

        // Estado Pulso:  Saludando

        setState(PulsoStates.GREETING);

        pulsoImage.src =
            "ASSETS/img.Pulso/pulso-wave.webp";


        setTimeout(() => {

            // Estado Pulso:  En Reposo

            setState(PulsoStates.IDLE);

            pulsoImage.src =
                "ASSETS/img.Pulso/pulso-idle.webp";

        }, 3000);

    }, 3000);

});
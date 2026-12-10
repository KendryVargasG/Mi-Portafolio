import {
    PulsoStates,
    setState
} from './pulso-state.js';

import {
    initUI
} from './pulso-ui.js';


// 01. Saludo 

document.addEventListener("DOMContentLoaded", () => {

    initUI();

    const pulsoImage =
        document.querySelector("#pulso-avatar img");

    if (!pulsoImage) return;

    setTimeout(() => {

        // Saludando

        setState(PulsoStates.GREETING);

        pulsoImage.src =
            "ASSETS/img.Pulso/pulso-wave.png";


        setTimeout(() => {

            // En Reposo

            setState(PulsoStates.IDLE);

            pulsoImage.src =
                "ASSETS/img.Pulso/pulso-idle.png";

        }, 3000);

    }, 3000);

});
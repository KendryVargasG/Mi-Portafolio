import {
    PulsoStates,
    setState,
    restState
} from './pulso-state.js';


import {
    initUI
} from './pulso-ui.js';


// 01. Inicialización

document.addEventListener("DOMContentLoaded", () => {

    initUI();


    setTimeout(() => {

        // Estado Pulso: Saludando

        // Nota Relevante: Solo saluda si el visitante aún no abrió el panel
        
        if (restState() === PulsoStates.IDLE) {
            setState(PulsoStates.GREETING, 3000);
        }

    }, 3000);

});
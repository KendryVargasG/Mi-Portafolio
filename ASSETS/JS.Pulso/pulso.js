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


    setTimeout(() => {

        // Estado Pulso: Saludando

        setState(PulsoStates.GREETING, 3000);

    }, 3000);

});
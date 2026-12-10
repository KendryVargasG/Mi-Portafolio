// Pulso - Estados

export const PulsoStates = {

    IDLE: "idle",
    GREETING: "greeting"

};

let currentState = PulsoStates.IDLE;


// Cambiar estado

export function setState(newState) {

    currentState = newState;

    console.log(`PULSO → ${newState}`);

}


// Obtener estado actual

export function getState() {

    return currentState;

}
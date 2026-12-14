// Pulso - Estados

export const PulsoStates = {
    IDLE: "idle",
    GREETING: "wave",
    EXPLAIN: "explain",
    LISTEN: "listen",
    THINKING: "thinking"
};


Object.values(PulsoStates).forEach((state) => {
    new Image().src = `ASSETS/img.Pulso/pulso-${state}.webp`;
});

// Pulso acciones: escucha si el panel está abierto, reposa si está cerrado
export function restState() {
    const isOpen = document.querySelector("#pulso-panel.active");
    return isOpen ? PulsoStates.LISTEN : PulsoStates.IDLE;
}

let timer;


export function setState(state, duration) {

    const image = document.querySelector("#pulso-avatar img");
    if (!image) return;

    clearTimeout(timer);
    image.src = `ASSETS/img.Pulso/pulso-${state}.webp`;

    if (duration) {
        timer = setTimeout(() => setState(restState()), duration);
    }
}

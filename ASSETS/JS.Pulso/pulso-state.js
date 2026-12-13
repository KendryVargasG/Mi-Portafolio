// Pulso - Estados

export const PulsoStates = {
    IDLE: "idle",
    GREETING: "wave",
    EXPLAIN: "explain"
};

let timer;


export function setState(state, duration) {

    const image = document.querySelector("#pulso-avatar img");
    if (!image) return;

    clearTimeout(timer);
    image.src = `ASSETS/img.Pulso/pulso-${state}.webp`;

    if (duration) {
        timer = setTimeout(() => setState(PulsoStates.IDLE), duration);
    }
}

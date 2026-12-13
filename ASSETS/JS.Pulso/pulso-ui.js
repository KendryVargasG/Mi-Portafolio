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


 <button
 class="pulso-option"
 id="about-kendry">


 Conocer a Kendry Y. Vargas Gaviria


 </button>


 <button
 class="pulso-option"
 id="projects-button">


 Explorar Proyectos


 </button>


 <button
 class="pulso-option">


 Ver Habilidades


 </button>


 <button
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


 // Respuesta: Sobre Kendry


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


 <button
 class="pulso-option"
 id="project-coliber">


 📚 COLIBER


 </button>


 <button

 class="pulso-option"
 id="project-lunaria">


 🌙 LUNARIA


 </button>


 <button

 class="pulso-option"
 id="project-sidein">


 🔥 SIDEIN


 </button>


 `;


 chat.appendChild(projectOptions);


 // Botón COLIBER


const coliberButton =
 document.querySelector("#project-coliber");

const lunariaButton =
document.querySelector("#project-lunaria");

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


 closeButton.addEventListener("click", () => {


 panel.classList.remove("active");


 });


 }


}

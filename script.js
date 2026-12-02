
// 1. EVENTO CLICK: cambiar color de fondo

const botonColor = document.querySelector("#boton-color");

function generarColorAleatorio() {
    const rojo = Math.floor(Math.random() * 256);
    const verde = Math.floor(Math.random() * 256);
    const azul = Math.floor(Math.random() * 256);

    return `rgb(${rojo}, ${verde}, ${azul})`;
}

botonColor.addEventListener("click", () => {
    document.body.style.backgroundColor = generarColorAleatorio();
});


// 2. EVENTO KEYDOWN: detectar una tecla

const campoTexto = document.querySelector("#campo-texto");
const salidaTecla = document.querySelector("#salida-tecla");

campoTexto.addEventListener("keydown", (evento) => {
    salidaTecla.textContent = "Presionaste la tecla: " + evento.key;
});


// 3. VALIDACIÓN DEL FORMULARIO

const formulario = document.querySelector("#formulario");
const campoNombre = document.querySelector("#nombre");
const campoApellido = document.querySelector("#apellido");
const mensajeFormulario = document.querySelector("#mensaje-formulario");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (campoNombre.value.trim() === "" || campoApellido.value.trim() === "") {

        mensajeFormulario.textContent = "Debes completar ambos campos.";
        mensajeFormulario.style.color = "red";

    } else {

        mensajeFormulario.textContent = "Formulario enviado correctamente.";
        mensajeFormulario.style.color = "green";

        campoNombre.value = "";
        campoApellido.value = "";
    }
});


// 4. BURBUJEO DE EVENTOS

const contenedorBurbujeo = document.querySelector("#contenedor-burbujeo");
const botonBurbujeo = document.querySelector("#boton-burbujeo");
const registroBurbujeo = document.querySelector("#registro-burbujeo");

function registrarEvento(evento) {

    const objetivo = evento.target.tagName;
    const actual = evento.currentTarget.tagName;

    registroBurbujeo.textContent +=
        "Target: " + objetivo + " | CurrentTarget: " + actual + "\n";
}

botonBurbujeo.addEventListener("click", registrarEvento);
contenedorBurbujeo.addEventListener("click", registrarEvento);
document.body.addEventListener("click", registrarEvento);


// 5. DETENER LA PROPAGACIÓN

botonBurbujeo.addEventListener("click", (evento) => {

    if (evento.shiftKey) {
        evento.stopPropagation();

        registroBurbujeo.textContent +=
            "El burbujeo fue detenido en BUTTON\n";
    }
});


// 6. DELEGACIÓN DE EVENTOS

const contenedorRecuadros = document.querySelector("#contenedor-recuadros");

contenedorRecuadros.addEventListener("click", (evento) => {

    if (evento.target.classList.contains("recuadro")) {

        evento.target.style.backgroundColor = generarColorAleatorio();
    }
});


// 7. LISTA DE TAREAS

const nuevaTarea = document.querySelector("#nueva-tarea");
const botonAgregar = document.querySelector("#agregar-tarea");
const listaTareas = document.querySelector("#lista-tareas");

botonAgregar.addEventListener("click", () => {

    const texto = nuevaTarea.value.trim();

    if (texto === "") {
        alert("Escribe una tarea.");
        return;
    }

    const tarea = document.createElement("li");

    tarea.textContent = texto;
    tarea.className = "tarea";

    listaTareas.appendChild(tarea);

    nuevaTarea.value = "";
});

listaTareas.addEventListener("click", (evento) => {

    if (evento.target.classList.contains("tarea")) {
        evento.target.remove();
    }

});

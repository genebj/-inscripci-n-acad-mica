// ============================
// FORMULARIO DE INSCRIPCIÓN
// ============================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Obtener datos
    const nombre = document.getElementById("nombre").value.trim();
    const matricula = document.getElementById("matricula").value.trim();
    const carrera = document.getElementById("carrera").value;
    const correo = document.getElementById("correo").value.trim();
    const telefono = document.getElementById("telefono").value.trim();

    const mensaje = document.getElementById("mensaje");

    // Limpiar estilos anteriores
    document.querySelectorAll("input, select").forEach(campo => {
        campo.classList.remove("error");
        campo.classList.remove("correcto");
    });

    mensaje.innerHTML = "";

    // Expresiones regulares
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
    const regexMatricula = /^\d{4}-\d{4}$/;
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^\d{3}-\d{3}-\d{4}$/;

    // Campos vacíos
    if (
        nombre === "" ||
        matricula === "" ||
        carrera === "" ||
        correo === "" ||
        telefono === ""
    ) {

        mensaje.innerHTML = "Debe completar todos los campos.";
        mensaje.style.color = "red";

        if (nombre === "") document.getElementById("nombre").classList.add("error");
        if (matricula === "") document.getElementById("matricula").classList.add("error");
        if (carrera === "") document.getElementById("carrera").classList.add("error");
        if (correo === "") document.getElementById("correo").classList.add("error");
        if (telefono === "") document.getElementById("telefono").classList.add("error");

        return;
    }

    // Nombre
    if (!regexNombre.test(nombre)) {

        document.getElementById("nombre").classList.add("error");
        mensaje.innerHTML = "El nombre solo puede contener letras.";
        mensaje.style.color = "red";
        return;

    } else {

        document.getElementById("nombre").classList.add("correcto");

    }

    // Matrícula
    if (!regexMatricula.test(matricula)) {

        document.getElementById("matricula").classList.add("error");
        mensaje.innerHTML = "La matrícula debe tener el formato 2026-0001.";
        mensaje.style.color = "red";
        return;

    } else {

        document.getElementById("matricula").classList.add("correcto");

    }

    // Carrera
    document.getElementById("carrera").classList.add("correcto");

    // Correo
    if (!regexCorreo.test(correo)) {

        document.getElementById("correo").classList.add("error");
        mensaje.innerHTML = "Correo electrónico inválido.";
        mensaje.style.color = "red";
        return;

    } else {

        document.getElementById("correo").classList.add("correcto");

    }

    // Teléfono
    if (!regexTelefono.test(telefono)) {

        document.getElementById("telefono").classList.add("error");
        mensaje.innerHTML = "El teléfono debe tener el formato 809-555-1234.";
        mensaje.style.color = "red";
        return;

    } else {

        document.getElementById("telefono").classList.add("correcto");

    }

    // Enviar al servidor
    try {

        const respuesta = await fetch("http://localhost:3000", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                nombre,
                matricula,
                carrera,
                correo,
                telefono
            })

        });

        const datos = await respuesta.json();

        mensaje.innerHTML = datos.mensaje;
        mensaje.style.color = "green";

    } catch (error) {

        mensaje.innerHTML = "No se pudo conectar con el servidor.";
        mensaje.style.color = "red";

    }

});

// ============================
// JERARQUÍA DE OBJETOS
// ============================

// Objeto
const estudiante = {

    nombre: "Estudiante",

    carrera: "Ingeniería en Software",

    semestre: 3

};

// Arreglo
const materias = [

    "Programación Web",

    "Base de Datos",

    "Redes de Computadoras",

    "Ingeniería de Software",

    "Matemática Discreta"

];

// Evento
document.getElementById("btnMaterias").addEventListener("click", mostrarMaterias);

// Función
function mostrarMaterias() {

    let lista = "<h3>Materias disponibles</h3><ul>";

    materias.forEach(function (materia) {

        lista += "<li>" + materia + "</li>";

    });

    lista += "</ul>";

    lista += "<p><strong>Carrera:</strong> " + estudiante.carrera + "</p>";

    lista += "<p><strong>Semestre:</strong> " + estudiante.semestre + "</p>";

    document.getElementById("resultadoMaterias").innerHTML = lista;

}
function mostrarMensaje(){

    document.getElementById("demoApplet").innerHTML =
    "✔ Esta función reemplaza el antiguo Applet de Java utilizando JavaScript.";

}
function mostrarMensaje() {

    document.getElementById("demoApplet").innerHTML =
    "✔ Demostración completada. Esta función reemplaza el antiguo Applet de Java utilizando HTML5, CSS3 y JavaScript.";

}
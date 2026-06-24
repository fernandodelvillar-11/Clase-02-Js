// =============================================
// VARIABLES GLOBALES
// =============================================

const btnValidar = document.getElementById("btnValidar");
const divErrores = document.getElementById("errores");

// Arreglo que almacenará los mensajes de error encontrados
let errores = [];

// =============================================
// EVENTOS
// =============================================

// Escuchamos el clic del botón "Registrar"
btnValidar.addEventListener("click", function () {
    validarFormulario();
});

// =============================================
// FUNCIONES
// =============================================

// Función principal que orquesta la validación
function validarFormulario() {

    // Limpiamos errores anteriores antes de cada validación
    errores = [];
    divErrores.innerHTML = "";

    // Obtenemos los valores del formulario
    const nombre        = document.getElementById("nombre").value.trim();
    const correo        = document.getElementById("correo").value.trim();
    const carrera       = document.getElementById("carrera").value;
    const semestre      = document.getElementById("semestre").value;
    const promedio      = parseFloat(document.getElementById("promedio").value);
    const fechaNac      = document.getElementById("fechaNacimiento").value;

    // Validamos cada campo
    validarNombre(nombre);
    validarCorreo(correo);
    validarCarrera(carrera);
    validarSemestre(semestre);
    validarPromedio(promedio);
    validarFecha(fechaNac);

    // Si hay errores, los mostramos en el DOM
    if (errores.length > 0) {
        mostrarErrores();
        console.warn("Formulario con errores:", errores); // Depuración en consola
        return; // Detenemos el flujo
    }

    // Si no hay errores, guardamos y redirigimos
    console.log("Formulario válido. Guardando datos..."); // Depuración en consola
    guardarDatos(nombre, correo, carrera, semestre, promedio, fechaNac);
}

// Valida que el nombre no esté vacío y tenga al menos 3 caracteres
function validarNombre(nombre) {
    if (nombre === "") {
        errores.push("El nombre es obligatorio.");
    } else if (nombre.length < 3) {
        errores.push("El nombre debe tener al menos 3 caracteres.");
    }
}

// Valida que el correo tenga formato válido usando una expresión regular
function validarCorreo(correo) {
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (correo === "") {
        errores.push("El correo es obligatorio.");
    } else if (!formatoCorreo.test(correo)) {
        errores.push("El formato del correo no es válido.");
    }
}

// Valida que se haya seleccionado una carrera
function validarCarrera(carrera) {
    if (carrera === "") {
        errores.push("Debes seleccionar una carrera.");
    }
}

// Valida que se haya seleccionado un semestre
function validarSemestre(semestre) {
    if (semestre === "") {
        errores.push("Debes seleccionar un semestre.");
    }
}

// Valida que el promedio esté entre 1.0 y 7.0
function validarPromedio(promedio) {
    if (isNaN(promedio)) {
        errores.push("El promedio es obligatorio.");
    } else if (promedio < 1.0 || promedio > 7.0) {
        errores.push("El promedio debe estar entre 1.0 y 7.0.");
    }
}

// Valida que la fecha no esté vacía y que el alumno sea mayor de 15 años
function validarFecha(fechaNac) {
    if (fechaNac === "") {
        errores.push("La fecha de nacimiento es obligatoria.");
        return;
    }

    const hoy       = new Date();
    const nacimiento = new Date(fechaNac);
    let edad        = hoy.getFullYear() - nacimiento.getFullYear();

    // Ajuste si todavía no ha cumplido años este año
    if (
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())
    ) {
        edad--;
    }

    if (edad < 15) {
        errores.push("El alumno debe tener al menos 15 años.");
    }
}

// Recorre el arreglo de errores con un bucle FOR y los muestra en el DOM
function mostrarErrores() {
    let html = "<ul>";

    for (let i = 0; i < errores.length; i++) {
        html += "<li>" + errores[i] + "</li>";
    }

    html += "</ul>";
    divErrores.innerHTML = html;
}

// Guarda los datos en localStorage y redirige a perfil.html
function guardarDatos(nombre, correo, carrera, semestre, promedio, fechaNac) {

    // Calculamos el estado académico con if / else if / else
    let estado;

    if (promedio >= 5.5) {
        estado = "Destacado";
    } else if (promedio >= 4.0) {
        estado = "Regular";
    } else {
        estado = "En riesgo";
    }

    // Objeto con todos los datos del alumno
    const alumno = {
        nombre:    nombre,
        correo:    correo,
        carrera:   carrera,
        semestre:  semestre + "° Semestre",
        promedio:  promedio.toFixed(1),
        estado:    estado
    };

    // Guardamos el objeto como string en localStorage
    localStorage.setItem("alumno", JSON.stringify(alumno));

    console.log("Datos guardados en localStorage:", alumno); // Depuración

    // Redirigimos a la página de perfil
    window.location.href = "perfil.html";
}
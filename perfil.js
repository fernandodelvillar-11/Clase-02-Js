// =============================================
// VARIABLES GLOBALES
// =============================================

const btnVolver = document.getElementById("btnVolver");
const btnCerrar = document.getElementById("btnCerrar");

// =============================================
// INICIO: Cargar datos al abrir la página
// =============================================

cargarPerfil();

// =============================================
// EVENTOS
// =============================================

btnVolver.addEventListener("click", function () {
    window.location.href = "formulario.html";
});

btnCerrar.addEventListener("click", function () {
    cerrarRegistro();
});

// =============================================
// FUNCIONES
// =============================================

// Lee el localStorage y muestra los datos en el DOM
function cargarPerfil() {

    const datosGuardados = localStorage.getItem("alumno");

    // Si no hay datos guardados, redirigimos al formulario
    if (!datosGuardados) {
        console.warn("No hay datos en localStorage. Redirigiendo..."); // Depuración
        window.location.href = "formulario.html";
        return;
    }

    // Convertimos el string JSON de vuelta a objeto
    const alumno = JSON.parse(datosGuardados);

    console.log("Datos cargados desde localStorage:", alumno); // Depuración

    // Usamos map() sobre los campos del perfil para llenarlos
    // Cada elemento del arreglo es [idDelElemento, valorDelAlumno]
    const campos = [
        ["nombreAlumno",   alumno.nombre],
        ["correoAlumno",   alumno.correo],
        ["carreraAlumno",  alumno.carrera],
        ["semestreAlumno", alumno.semestre],
        ["promedioAlumno", alumno.promedio],
        ["estadoAlumno",   alumno.estado]
    ];

    // map() recorre el arreglo y llena cada campo en el DOM
    campos.map(function (campo) {
        const id     = campo[0];
        const valor  = campo[1];
        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor;
        }
    });

    // Aplicamos color al estado usando if / else if / else
    aplicarColorEstado(alumno.estado);
}

// Colorea el estado según el valor
function aplicarColorEstado(estado) {
    const spanEstado = document.getElementById("estadoAlumno");

    if (estado === "Destacado") {
        spanEstado.style.color = "#16a34a"; // verde
    } else if (estado === "Regular") {
        spanEstado.style.color = "#d97706"; // amarillo
    } else {
        spanEstado.style.color = "#dc2626"; // rojo
    }
}

// Borra los datos del localStorage y redirige al formulario
function cerrarRegistro() {

    // Usamos un bucle WHILE para confirmar que el localStorage quedó limpio
    let intentos = 0;

    while (localStorage.getItem("alumno") !== null && intentos < 5) {
        localStorage.removeItem("alumno");
        intentos++;
    }

    console.log("Registro cerrado. localStorage limpio. Intentos:", intentos); // Depuración
    window.location.href = "formulario.html";
}
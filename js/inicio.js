const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");


const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);
if (!usuario) {
    window.location.href = "index.html";
} else {
    bienvenida.textContent = usuario.nombre;
}

cerrarSesion.addEventListener("click", function () {

    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";

});

const formEstudiante = document.querySelector("#formEstudiante");
const datosEstudiantes = document.querySelector("#datosEstudiantes");

// 6. Registrar estudiante
formEstudiante.addEventListener("submit", function (event) {

    event.preventDefault();

    const datos = new FormData(formEstudiante);

    for (let [campo, valor] of datos.entries()) {

        if (valor.trim() === "") {
            alert("Todos los campos son obligatorios");
            return;
        }

    }

    const estudiante = Object.fromEntries(datos.entries());

    let estudiantes = JSON.parse(
        localStorage.getItem("estudiantes")
    ) || [];

    // Agregar el nuevo estudiante
    estudiantes.push(estudiante);

    // Guardar los estudiantes en LocalStorage
    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    alert("Estudiante registrado correctamente");

    // Limpiar el formulario
    formEstudiante.reset();

    // Mostrar nuevamente los estudiantes
    mostrarEstudiantes();

});


// 7. Mostrar estudiantes registrados
function mostrarEstudiantes() {

    // Obtener los estudiantes guardados
    const estudiantes = JSON.parse(
        localStorage.getItem("estudiantes")
    ) || [];

    // Limpiar el contenido anterior
    datosEstudiantes.innerHTML = "";

    // Recorrer el arreglo de estudiantes
    estudiantes.forEach(function (estudiante, index) {

        // Crear un contenedor para cada estudiante
        const contenedor = document.createElement("div");

        // Mostrar los datos del estudiante
        contenedor.innerHTML = `
            <h4>Estudiante ${index + 1}</h4>

            <p><strong>Nombre:</strong> ${estudiante.nombre}</p>
            <p><strong>Documento:</strong> ${estudiante.documento}</p>
            <p><strong>Edad:</strong> ${estudiante.edad}</p>
            <p><strong>Correo:</strong> ${estudiante.correo}</p>
            <p><strong>Teléfono:</strong> ${estudiante.telefono}</p>
            <p><strong>Dirección:</strong> ${estudiante.direccion}</p>
            <p><strong>Ciudad:</strong> ${estudiante.ciudad}</p>
            <p><strong>Departamento:</strong> ${estudiante.departamento}</p>
            <p><strong>Fecha de nacimiento:</strong> ${estudiante.fechaNacimiento}</p>
            <p><strong>Género:</strong> ${estudiante.genero}</p>
            <p><strong>Programa:</strong> ${estudiante.programa}</p>
            <p><strong>Institución:</strong> ${estudiante.institucion}</p>
            <p><strong>Ficha:</strong> ${estudiante.ficha}</p>
            <p><strong>Jornada:</strong> ${estudiante.jornada}</p>
            <p><strong>Contacto de emergencia:</strong> ${estudiante.contactoEmergencia}</p>

            <hr>
        `;

        // Agregar el estudiante a la página
        datosEstudiantes.appendChild(contenedor);

    });

}


// 8. Mostrar los estudiantes al cargar la página
mostrarEstudiantes();

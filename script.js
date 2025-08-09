// Array para almacenar las tareas
let tareas = [];

// Cargar tareas desde LocalStorage al iniciar
document.addEventListener('DOMContentLoaded', function () {
    cargarTareas();
    mostrarTareas();
});

// Función para cargar tareas desde LocalStorage
function cargarTareas() {
    try {
        const tareasGuardadas = localStorage.getItem('tareas');
        if (tareasGuardadas) {
            tareas = JSON.parse(tareasGuardadas);
        }
    } catch (error) {
        mostrarMensaje('Error al cargar las tareas: ' + error.message, 'error');
    }
}

// Función para guardar tareas en LocalStorage
function guardarTareas() {
    try {
        localStorage.setItem('tareas', JSON.stringify(tareas));
        mostrarMensaje('Tareas guardadas correctamente', 'success');
    } catch (error) {
        mostrarMensaje('Error al guardar las tareas: ' + error.message, 'error');
    }
}

// Función para agregar una nueva tarea
function agregarTarea() {
    try {
        const titulo = document.getElementById('titulo').value.trim();
        const descripcion = document.getElementById('descripcion').value.trim();
        const fecha = document.getElementById('fecha').value;

        // Validar campos
        if (!titulo || !descripcion || !fecha) {
            throw new Error('Todos los campos son obligatorios');
        }

        // Verificar si la tarea ya existe
        const tareaExistente = tareas.find(tarea => tarea.titulo.toLowerCase() === titulo.toLowerCase());
        if (tareaExistente) {
            throw new Error('Ya existe una tarea con ese título');
        }

        // Crear nueva tarea
        const nuevaTarea = {
            titulo,
            descripcion,
            fecha
        };

        // Agregar al array
        tareas.push(nuevaTarea);

        // Guardar en LocalStorage
        guardarTareas();

        // Mostrar todas las tareas
        mostrarTareas();

        // Limpiar formulario
        document.getElementById('titulo').value = '';
        document.getElementById('descripcion').value = '';
        document.getElementById('fecha').value = '';

        mostrarMensaje('Tarea agregada correctamente', 'success');
    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Función para buscar una tarea por título
function buscarTarea() {
    try {
        const titulo = document.getElementById('titulo').value.trim();

        if (!titulo) {
            throw new Error('Ingrese un título para buscar');
        }

        const tareaEncontrada = tareas.filter(tarea =>
            tarea.titulo.toLowerCase().includes(titulo.toLowerCase())
        );

        if (tareaEncontrada.length > 0) {
            mostrarTareas(tareaEncontrada);
            mostrarMensaje(`Se encontraron ${tareaEncontrada.length} tareas`, 'success');
        } else {
            mostrarTareas([]);
            mostrarMensaje('No se encontró ninguna tarea con ese título', 'info');
        }
    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Función para eliminar una tarea por título
function eliminarTarea() {
    try {
        const titulo = document.getElementById('titulo').value.trim();

        if (!titulo) {
            throw new Error('Ingrese un título para eliminar');
        }

        const indice = tareas.findIndex(tarea =>
            tarea.titulo.toLowerCase() === titulo.toLowerCase()
        );

        if (indice === -1) {
            throw new Error('No se encontró ninguna tarea con ese título');
        }

        // Eliminar la tarea
        tareas.splice(indice, 1);

        // Guardar en LocalStorage
        guardarTareas();

        // Mostrar todas las tareas
        mostrarTareas();

        // Limpiar formulario
        document.getElementById('titulo').value = '';
        document.getElementById('descripcion').value = '';
        document.getElementById('fecha').value = '';

        mostrarMensaje('Tarea eliminada correctamente', 'success');
    } catch (error) {
        mostrarMensaje(error.message, 'error');
    }
}

// Función para mostrar tareas en la tabla
function mostrarTareas(tareasAMostrar = tareas) {
    const tbody = document.getElementById('tareas-body');
    tbody.innerHTML = '';

    if (tareasAMostrar.length === 0) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.colSpan = 3;
        cell.textContent = 'No hay tareas para mostrar';
        cell.style.textAlign = 'center';
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    tareasAMostrar.forEach(tarea => {
        const row = document.createElement('tr');

        const tituloCell = document.createElement('td');
        tituloCell.textContent = tarea.titulo;
        row.appendChild(tituloCell);

        const descripcionCell = document.createElement('td');
        descripcionCell.textContent = tarea.descripcion;
        row.appendChild(descripcionCell);

        const fechaCell = document.createElement('td');
        fechaCell.textContent = new Date(tarea.fecha).toLocaleDateString('es-ES');
        row.appendChild(fechaCell);

        tbody.appendChild(row);
    });
}

// Función para mostrar mensajes al usuario
function mostrarMensaje(mensaje, tipo) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = mensaje;
    messageDiv.className = 'message ' + tipo;
    messageDiv.style.display = 'block';

    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}
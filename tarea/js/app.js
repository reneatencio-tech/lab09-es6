
// Laboratorio 09 - Tarea individual
// Modulo principal

// Importaciones nombradas
import { curso, estudiantes } from "./datos.js";

// Importacion por defecto
import reporte from "./calculos.js";

// Spread de objeto
const nuevo = {
    ...estudiantes[0],
    nombre: "Ana María"
};

// Spread de arreglo
const todos = [...estudiantes, nuevo];

// Mostrar el curso en la consola
console.log(`Curso: ${curso}`);

// Mostrar el curso en la pagina
document.querySelector("#curso").textContent = `Curso: ${curso}`;

// Seleccionar la lista de reportes
const lista = document.querySelector("#reportes");

// Mostrar los reportes en la consola y en la pagina
todos.forEach(estudiante => {

    const resultado = reporte(estudiante);

    console.log(resultado);

    lista.innerHTML += `<li>${resultado}</li>`;

});

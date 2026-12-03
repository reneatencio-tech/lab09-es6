
// Laboratorio 09 - Tarea individual
// Modulo de calculos

// Arrow function y operador rest
export const promedio = (...notas) => {

    let suma = 0;

    for (const nota of notas) {
        suma += nota;
    }

    return suma / notas.length;
};

// Arrow function y parametro por defecto
export const estado = (nota, minima = 13) =>
    nota >= minima ? "Aprobado" : "Desaprobado";

// Desestructuracion, spread y template literal
const reporte = ({ nombre, notas }) => {

    const prom = promedio(...notas);

    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

// Exportacion por defecto
export default reporte;

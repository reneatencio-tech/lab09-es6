# Laboratorio 09 - JavaScript Moderno ES6+

## Descripcion

Proyecto academico desarrollado para el Laboratorio 09
de TECSUP, orientado a la aplicacion de las caracteristicas
modernas de JavaScript ES6+.

El proyecto incluye una refactorizacion de codigo ES5
a ES6+, utilizando modulos para mejorar la legibilidad,
organizacion y mantenimiento del codigo.

## Tarea individual

La tarea consiste en desarrollar un sistema de reporte
de calificaciones que permite calcular el promedio
de los estudiantes y determinar su estado academico.

## Tecnologias utilizadas

- HTML5
- JavaScript ES6+
- Visual Studio Code
- Live Server
- Git
- GitHub

## Estructura de la tarea

```text
tarea/
├── index.html
└── js/
    ├── datos.js
    ├── calculos.js
    └── app.js
```

## Descripcion de los modulos

| Modulo | Responsabilidad |
|--------|-----------------|
| datos.js | Almacenar el curso, estudiantes y notas. |
| calculos.js | Calcular promedios, estados y reportes. |
| app.js | Integrar los modulos y mostrar los resultados. |
| index.html | Presentar los resultados en el navegador. |

## Tecnicas ES6+ aplicadas

| Tecnica | Aplicacion |
|---------|------------|
| const | Declarar variables que no se reasignan. |
| let | Declarar variables que cambian de valor. |
| Arrow functions | Simplificar la declaracion de funciones. |
| Parametros por defecto | Establecer la nota minima en 13. |
| Desestructuracion | Extraer el nombre y las notas. |
| Rest | Recibir una cantidad variable de notas. |
| Spread de argumentos | Enviar las notas a la funcion promedio. |
| Spread de objetos | Crear una copia del estudiante Ana. |
| Spread de arreglos | Incorporar a Ana Maria. |
| Template literals | Construir los reportes de calificaciones. |
| Export nombrado | Exportar datos y funciones. |
| Export default | Exportar la funcion reporte. |
| Import | Integrar los modulos JavaScript. |

## Comparacion de resultados

| Estudiante | ES5 | ES6+ | Estado |
|------------|-----|------|--------|
| Ana | 16.3 | 16.3 | Aprobado |
| Luis | 12.0 | 12.0 | Desaprobado |
| Rosa | 18.7 | 18.7 | Aprobado |
| Ana Maria | 16.3 | 16.3 | Aprobado |

Los resultados obtenidos mediante JavaScript ES6+
coinciden con los resultados del codigo original ES5.

## Instalacion y ejecucion

1. Clonar el repositorio.
2. Abrir el proyecto en Visual Studio Code.
3. Instalar la extension Live Server.
4. Abrir el archivo tarea/index.html.
5. Seleccionar Open with Live Server.
6. Presionar F12 para visualizar la consola.

## Enlaces del proyecto

- [Parte guiada](index.html)
- [Tarea individual](tarea/index.html)
- [Modulo de datos](tarea/js/datos.js)
- [Modulo de calculos](tarea/js/calculos.js)
- [Modulo principal](tarea/js/app.js)

## Verificacion de cumplimiento

- [x] Reemplazo de var por const y let.
- [x] Uso de arrow functions.
- [x] Uso de parametros por defecto.
- [x] Desestructuracion de objetos.
- [x] Aplicacion del operador rest.
- [x] Aplicacion del operador spread.
- [x] Uso de template literals.
- [x] Creacion de tres modulos JavaScript.
- [x] Exportaciones nombradas.
- [x] Exportacion por defecto.
- [x] Importacion de modulos.
- [x] Visualizacion de resultados en HTML.
- [x] Visualizacion de resultados en consola.
- [x] Comparacion de resultados ES5 y ES6+.

## Conclusion

La refactorizacion del codigo ES5 a ES6+ permitio
obtener un codigo mas organizado, legible y modular,
conservando los resultados originales del programa.

Proyecto academico - TECSUP 2026.

## Demostracion en vivo

- [Ver parte guiada del Laboratorio 09](https://reneatencio-tech.github.io/lab09-es6/)

- [Ver tarea individual - Reporte de calificaciones](https://reneatencio-tech.github.io/lab09-es6/tarea/)
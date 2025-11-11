/* modulos_ejercicio1.js
  Ejemplo de export default (archivo separado 'modulo_saludo.js' debe contener la exportación).
  Aquí se muestra el contenido que iría en cada archivo. */
// modulo_saludo.js
export default function saludarModulo(nombre) { return `Hola desde módulo: ${nombre}`; }

// main_import.js
// import saludarModulo from './modulo_saludo.js';
// console.log(saludarModulo('María'));

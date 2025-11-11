// funciones_ejercicio9.js
// Clausura: función que devuelve otra función
function multiplicador(factor) { return function(n) { return n * factor; }; }
const doble = multiplicador(2);
console.log('doble(5)=', doble(5));

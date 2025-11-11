// variables_ejercicio2.js
// Edad y años restantes hasta 100 con parseInt y validación
const edadStr = prompt("variables_ejercicio2 - ¿Cuántos años tienes?");
const edad = parseInt(edadStr, 10);
if (isNaN(edad)) {
  alert("Por favor ingresa un número válido para la edad.");
} else {
  alert(`Te faltan ${100 - edad} años para llegar a 100.`);
}

// funciones_ejercicio8.js
// Descuento por edad con ternario
const precioConDescuento = (precio, edad) => edad < 12 ? precio*0.5 : precio;
console.log(precioConDescuento(100,10));

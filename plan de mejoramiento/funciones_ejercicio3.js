// funciones_ejercicio3.js
// Clasificación por edad con anidamiento
function clasificarEdad(e) {
  if (e < 0) return 'Inválido';
  if (e < 13) return 'Niño';
  if (e < 18) return 'Adolescente';
  if (e < 65) return 'Adulto';
  return 'Adulto mayor';
}
console.log(clasificarEdad(20));

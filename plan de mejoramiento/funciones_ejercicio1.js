// funciones_ejercicio1.js
// Calcular nota final con condicionales
function notaFinal(p, pr, e) {
  const promedio = (p+pr+e)/3;
  if (promedio >= 90) return 'A';
  else if (promedio >= 80) return 'B';
  else if (promedio >= 70) return 'C';
  else if (promedio >= 60) return 'D';
  return 'F';
}
console.log('funciones_ejercicio1 ->', notaFinal(85,90,78));

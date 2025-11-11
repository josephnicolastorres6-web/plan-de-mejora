// funciones_ejercicio4.js
// Verificar número primo
function esPrimo(n) {
  if (n <= 1) return false;
  for (let i=2;i<=Math.sqrt(n);i++) if(n%i===0) return false;
  return true;
}
console.log('17 es primo?', esPrimo(17));

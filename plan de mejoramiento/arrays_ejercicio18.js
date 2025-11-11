// arrays_ejercicio8.js
// matriz 2x2 suma
const mat = [[1,2],[3,4]];
let total = 0;
for(let i=0;i<mat.length;i++) for(let j=0;j<mat[i].length;j++) total += mat[i][j];
console.log('arrays_ejercicio8 -> suma =', total);

// arrays_ejercicio10.js
// máximo con reduce
const arr10 = [12,7,22,3,18];
const max = arr10.reduce((m,v)=> v>m? v:m, arr10[0]);
console.log('arrays_ejercicio10 -> max =', max);

/* fs_ejercicio2.js - Node.js (APPEND)
   Agrega una línea al archivo anterior. */
const fs = require('fs');
fs.appendFile('fs_ejercicio1.txt', 'Línea agregada\n', err => {
  if (err) console.error(err);
  else console.log('fs_ejercicio2 -> contenido agregado');
});

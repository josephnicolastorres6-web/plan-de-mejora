/* fs_ejercicio1.js - Node.js (CREATE)
   Crea 'fs_ejercicio1.txt' con un contenido inicial. */
const fs = require('fs');
fs.writeFile('fs_ejercicio1.txt', 'Contenido inicial\n', (err) => {
  if (err) return console.error('Error:', err);
  console.log('fs_ejercicio1 -> archivo creado');
});

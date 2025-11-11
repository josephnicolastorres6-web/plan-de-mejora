/* fs_ejercicio10.js - Node.js (CRUD secuencial síncrono)
   Crea, lee, actualiza y elimina un archivo de demostración */
const fs = require('fs');
const ruta = 'crud_demo.txt';
fs.writeFileSync(ruta, 'Inicio\n');
let contenido = fs.readFileSync(ruta,'utf8');
contenido += 'Añadido\n';
fs.writeFileSync(ruta, contenido);
console.log('fs_ejercicio10 -> antes de eliminar, contenido:\n', fs.readFileSync(ruta,'utf8'));
fs.unlinkSync(ruta);
console.log('fs_ejercicio10 -> archivo eliminado');

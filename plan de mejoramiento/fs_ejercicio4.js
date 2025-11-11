/* fs_ejercicio4.js - Node.js
   Crea 3 archivos usando writeFileSync (síncrono) */
const fs = require('fs');
for(let i=1;i<=3;i++){
  fs.writeFileSync(`prueba_${i}.txt`, `Archivo de prueba ${i}\n`);
}
console.log('fs_ejercicio4 -> 3 archivos creados (sincrónico)');

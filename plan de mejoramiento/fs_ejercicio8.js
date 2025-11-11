/* fs_ejercicio8.js - Node.js (DELETE)
   Verifica existencia y elimina archivo 'fs_update.txt' si existe. */
const fs = require('fs');
if(fs.existsSync('fs_update.txt')){
  fs.unlinkSync('fs_update.txt');
  console.log('fs_ejercicio8 -> fs_update.txt eliminado');
} else console.log('fs_ejercicio8 -> no existe fs_update.txt');

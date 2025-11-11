/* fs_ejercicio7.js - Node.js
   Append y luego leer el archivo creado */
const fs = require('fs');
fs.appendFile('fs_update.txt','Primera línea\n', err=>{
  if(err) console.error(err);
  else fs.readFile('fs_update.txt','utf8',(e,d)=>console.log('fs_ejercicio7 ->', d));
});

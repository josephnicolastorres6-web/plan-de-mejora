/* fs_ejercicio9.js - Node.js (manejo de errores)
   Intento leer archivo que no existe para mostrar manejo de error. */
const fs = require('fs');
fs.readFile('archivo_no_existe.txt','utf8',(err,data)=>{
  if(err) console.log('fs_ejercicio9 -> Error esperado:', err.message);
  else console.log(data);
});

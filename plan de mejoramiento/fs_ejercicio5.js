/* fs_ejercicio5.js - Node.js
   Leer y contar líneas de un archivo */
const fs = require('fs');
fs.readFile('fs_ejercicio1.txt','utf8',(err,data)=>{
  if(err) return console.error(err);
  const lineas = data.split('\n').filter(Boolean).length;
  console.log('fs_ejercicio5 -> líneas =', lineas);
});

/* fs_ejercicio3.js - Node.js (READ)
   Lee y muestra el contenido de 'fs_ejercicio1.txt' */
const fs = require('fs');
fs.readFile('fs_ejercicio1.txt','utf8',(err,data)=>{
  if(err) return console.error(err);
  console.log('fs_ejercicio3 -> archivo dice:\n', data);
});

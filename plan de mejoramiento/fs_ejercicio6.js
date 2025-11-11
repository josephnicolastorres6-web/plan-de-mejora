/* fs_ejercicio6.js - Node.js (UPDATE parcial)
   Lee, reemplaza texto y reescribe el archivo */
const fs = require('fs');
fs.readFile('fs_ejercicio1.txt','utf8',(err,data)=>{
  if(err) return console.error(err);
  const nuevo = data.replace(/Línea agregada/g,'LÍNEA_REEMPLAZADA');
  fs.writeFile('fs_ejercicio1.txt', nuevo, err2=>{
    if(err2) console.error(err2);
    else console.log('fs_ejercicio6 -> archivo actualizado');
  });
});

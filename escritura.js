// escritura.js
const fs = require('fs');
const path = require('path');

const outPath = path.join(__dirname, 'data', 'salida.txt');
const writeStream = fs.createWriteStream(outPath, { encoding: 'utf8' });

writeStream.write('Primera línea escrita por streams\n');
writeStream.write('Segunda línea escrita por streams\n');

// Si hay datos asíncronos, usar writeStream.end() al final
writeStream.end('Última línea y cierre del stream\n', () => {
  console.log('Escritura finalizada ✅ -> data/salida.txt');
});

writeStream.on('error', (err) => {
  console.error('Error en escritura:', err);
});

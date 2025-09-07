// lectura.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'datos.txt');
const readStream = fs.createReadStream(filePath, { encoding: 'utf8', highWaterMark: 64 * 1024 });

readStream.on('data', (chunk) => {
  console.log('--- chunk recibido ---');
  console.log(chunk);
});

readStream.on('end', () => {
  console.log('Lectura finalizada ✅');
});

readStream.on('error', (err) => {
  console.error('Error leyendo archivo:', err);
});

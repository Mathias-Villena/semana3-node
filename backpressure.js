// backpressure.js
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'data', 'bigfile.txt'); // archivo grande (creado antes)
const dest = path.join(__dirname, 'data', 'salida_backpressure.txt');

const readStream = fs.createReadStream(src, { highWaterMark: 16 * 1024 }); // chunks pequeños para ver el efecto
const writeStream = fs.createWriteStream(dest);

readStream.on('data', (chunk) => {
  const ok = writeStream.write(chunk);
  if (!ok) { // write devolvió false -> buffer lleno
    console.log('Buffer lleno. Pausando lectura...');
    readStream.pause();
    writeStream.once('drain', () => {
      console.log('Drain. Reanudando lectura...');
      readStream.resume();
    });
  }
});

readStream.on('end', () => {
  writeStream.end();
  console.log('Lectura terminada, escritura cerrada ✅');
});

readStream.on('error', (err) => console.error('Error lectura:', err));
writeStream.on('error', (err) => console.error('Error escritura:', err));

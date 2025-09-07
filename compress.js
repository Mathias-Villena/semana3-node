// compress.js
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const src = path.join(__dirname, 'data', 'entrada.txt');
const dest = path.join(__dirname, 'data', 'entrada.txt.gz');

const readStream = fs.createReadStream(src);
const gzip = zlib.createGzip();
const writeStream = fs.createWriteStream(dest);

readStream.pipe(gzip).pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Archivo comprimido creado: data/entrada.txt.gz ✅');
});

readStream.on('error', (err) => console.error('Error lectura:', err));
writeStream.on('error', (err) => console.error('Error escritura:', err));

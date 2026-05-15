const fs = require('fs');
const unzipper = require('unzipper');

fs.createReadStream('ezgif-61610bdb26581000-jpg.zip')
  .pipe(unzipper.Extract({ path: 'public/frames' }))
  .on('close', () => {
    console.log('Unzipped successfully');
  })
  .on('error', (err) => {
    console.error('Error unzipping:', err);
  });

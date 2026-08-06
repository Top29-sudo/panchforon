import potrace from 'potrace';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, 'public', 'logo-transparent.png');
const outputPath = path.join(__dirname, 'public', 'logo.svg');

// Options to try and capture the logo nicely
const options = {
    color: '#7e070a', // The dark red color from the logo
    threshold: 200,   // Play with threshold to avoid noise
    optCurve: true,
    alphaMax: 1,
    optTolerance: 0.2
};

potrace.trace(inputPath, options, function(err, svg) {
  if (err) throw err;
  fs.writeFileSync(outputPath, svg);
  console.log('Successfully vectorized logo to:', outputPath);
});

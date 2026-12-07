// "Build" step: assemble the deployable site into dist/
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
fs.copyFileSync(path.join(__dirname, '..', 'public', 'index.html'), path.join(dist, 'index.html'));
fs.copyFileSync(path.join(__dirname, '..', 'calculator.js'), path.join(dist, 'calculator.js'));
console.log('Build complete: dist/ created');

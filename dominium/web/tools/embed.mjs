// embed the generated map data into dist/data.js (loads from file:// inside the Android WebView)
import fs from 'fs';
const map = fs.readFileSync('src/data/map.json', 'utf8');
const mesh = fs.readFileSync('src/data/mesh.bin').toString('base64');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/data.js', `window.__MAP=${map};\nwindow.__MESH="${mesh}";\n`);
console.log('dist/data.js', (fs.statSync('dist/data.js').size / 1e6).toFixed(2), 'MB');

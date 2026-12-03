// embed the generated map data and the terrain texture into dist/data.js (loads from file:// inside the Android WebView)
import fs from 'fs';
const map = fs.readFileSync('src/data/map.json', 'utf8');
const mesh = fs.readFileSync('src/data/mesh.bin').toString('base64');
const tex = fs.readFileSync('src/data/terrain.jpg').toString('base64');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/data.js', `window.__MAP=${map};\nwindow.__MESH="${mesh}";\nwindow.__TEX="data:image/jpeg;base64,${tex}";\n`);
console.log('dist/data.js', (fs.statSync('dist/data.js').size / 1e6).toFixed(2), 'MB');

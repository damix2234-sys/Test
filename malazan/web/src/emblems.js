// Heraldic shields and symbols drawn as inline SVG (no image files needed).
const S = {
  swords: c => `<g stroke="${c}" stroke-width="4.2" stroke-linecap="round"><path d="M18 18 L46 50 M46 18 L18 50"/></g>
    <g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M14 43 L23 52 M50 43 L41 52"/></g>
    <circle cx="13" cy="54" r="3" fill="${c}"/><circle cx="51" cy="54" r="3" fill="${c}"/>`,
  tower: c => `<path fill="${c}" d="M20 54 V26 H24 V20 H29 V26 H35 V20 H40 V26 H44 V54 Z"/><path fill="#0006" d="M29 54 V43 a3 3 0 0 1 6 0 V54 Z"/>`,
  moon: c => `<path fill="${c}" d="M36 13 A22 22 0 1 0 36 55 A26 26 0 0 1 36 13 Z"/>`,
  hammer: c => `<rect x="16" y="17" width="32" height="12" rx="2" fill="${c}"/><rect x="29" y="28" width="6" height="28" rx="2" fill="${c}"/>`,
  circle: c => `<circle cx="32" cy="34" r="16" fill="none" stroke="${c}" stroke-width="5"/><circle cx="32" cy="34" r="5" fill="${c}"/>`,
  flame: c => `<path fill="${c}" d="M32 14 C38 24 46 28 44 40 C43 49 37 54 32 54 C26 54 20 49 20 41 C20 33 26 30 27 22 C31 27 30 31 33 34 C36 28 33 20 32 14 Z"/>`,
  coin: c => `<circle cx="32" cy="34" r="17" fill="${c}"/><rect x="27" y="29" width="10" height="10" fill="#0007"/><circle cx="32" cy="34" r="13.5" fill="none" stroke="#0005" stroke-width="1.5"/>`,
  sword: c => `<path fill="${c}" d="M30 12 H34 V44 H30 Z M22 42 H42 V46 H22 Z M30 46 H34 V54 H30 Z"/><circle cx="32" cy="57" r="3" fill="${c}"/><path fill="${c}" d="M30 12 L32 7 L34 12 Z"/>`,
  wing: c => `<path fill="${c}" d="M14 46 C18 30 30 18 50 16 C46 22 48 24 44 28 C47 30 44 34 40 35 C43 38 38 41 34 41 C35 45 28 46 24 45 C22 49 17 50 14 46 Z"/>`,
  eye: c => `<path fill="${c}" d="M12 34 C20 22 44 22 52 34 C44 46 20 46 12 34 Z"/><circle cx="32" cy="34" r="7.5" fill="#0009"/><circle cx="32" cy="34" r="3" fill="${c}"/>`,
  skull: c => `<path fill="${c}" d="M32 15 C21 15 16 23 16 31 C16 37 20 40 22 42 V48 H42 V42 C44 40 48 37 48 31 C48 23 43 15 32 15 Z"/>
    <circle cx="25.5" cy="32" r="4.6" fill="#000b"/><circle cx="38.5" cy="32" r="4.6" fill="#000b"/><path fill="#000b" d="M32 37 L29 42 H35 Z"/>
    <path stroke="#000b" stroke-width="1.6" d="M27 45 V48 M32 45 V48 M37 45 V48"/>`,
  mask: c => `<path fill="${c}" d="M32 13 C20 13 15 22 15 31 C15 44 24 54 32 56 C40 54 49 44 49 31 C49 22 44 13 32 13 Z"/>
    <path fill="#000c" d="M20 30 L29 32 L28 35 L21 34 Z M44 30 L35 32 L36 35 L43 34 Z"/><path stroke="#000a" stroke-width="1.6" d="M32 16 V26"/>`,
  ice: c => `<g stroke="${c}" stroke-width="3.6" stroke-linecap="round"><path d="M32 14 V54 M15 24 L49 44 M49 24 L15 44"/>
    <path d="M27 17 L32 22 L37 17 M27 51 L32 46 L37 51 M15 30 L21 28 L19 22 M49 38 L43 40 L45 46 M49 30 L43 28 L45 22 M15 38 L21 40 L19 46"/></g>`,
  star: c => `<path fill="${c}" d="M32 12 L36 28 L52 24 L40 35 L50 50 L34 42 L32 58 L30 42 L14 50 L24 35 L12 24 L28 28 Z"/>`,
  whirl: c => `<path fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" d="M32 34 m0 0 a3 3 0 0 1 5 2 a7 7 0 0 1 -9 7 a11 11 0 0 1 -7 -14 a15 15 0 0 1 19 -9 a19 19 0 0 1 11 22"/>`,
  dog: c => `<ellipse cx="32" cy="42" rx="10" ry="8" fill="${c}"/><ellipse cx="19" cy="31" rx="4" ry="5.5" fill="${c}"/><ellipse cx="27" cy="23" rx="4" ry="5.5" fill="${c}"/>
    <ellipse cx="37" cy="23" rx="4" ry="5.5" fill="${c}"/><ellipse cx="45" cy="31" rx="4" ry="5.5" fill="${c}"/>`,
  flail: c => `<path stroke="${c}" stroke-width="4" stroke-linecap="round" d="M18 54 L30 34"/><path stroke="${c}" stroke-width="2.2" stroke-dasharray="3 2" fill="none" d="M30 34 C34 28 38 26 40 24"/>
    <circle cx="43" cy="21" r="7" fill="${c}"/><path stroke="${c}" stroke-width="2" d="M43 11 V14 M43 28 V31 M33 21 H36 M50 21 H53"/>`,
  crown: c => `<path fill="${c}" d="M14 46 L16 22 L25 33 L32 18 L39 33 L48 22 L50 46 Z"/><rect x="14" y="47" width="36" height="6" fill="${c}"/>
    <circle cx="16" cy="20" r="2.6" fill="${c}"/><circle cx="32" cy="16" r="2.6" fill="${c}"/><circle cx="48" cy="20" r="2.6" fill="${c}"/>`,
  wolf: c => `<path fill="${c}" d="M16 16 L26 26 H38 L48 16 L46 34 L40 46 L32 54 L24 46 L18 34 Z"/><path fill="#000b" d="M23 33 L29 35 L27 37 Z M41 33 L35 35 L37 37 Z"/><path fill="#000b" d="M29 46 H35 L32 50 Z"/>`,
  scales: c => `<g stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"><path d="M32 14 V52 M22 54 H42 M14 22 H50"/>
    <path d="M14 22 L9 36 M14 22 L19 36 M50 22 L45 36 M50 22 L55 36"/></g><path fill="${c}" d="M8 36 H20 A6 4 0 0 1 8 36 Z M44 36 H56 A6 4 0 0 1 44 36 Z"/>`,
  chain: c => `<g fill="none" stroke="${c}" stroke-width="4"><ellipse cx="20" cy="34" rx="8" ry="5.5"/><ellipse cx="32" cy="34" rx="8" ry="5.5" transform="rotate(90 32 34)"/><ellipse cx="44" cy="34" rx="8" ry="5.5"/></g>`,
  sun: c => `<circle cx="32" cy="34" r="9" fill="${c}"/><g stroke="${c}" stroke-width="3" stroke-linecap="round">
    <path d="M32 14 V20 M32 48 V54 M12 34 H18 M46 34 H52 M18 20 L22 24 M42 44 L46 48 M46 20 L42 24 M22 44 L18 48"/></g>`,
  claw: c => `<g fill="${c}"><path d="M18 52 C20 38 24 26 30 16 C28 28 26 40 22 52 Z"/><path d="M28 54 C30 40 34 28 40 18 C38 30 36 42 32 54 Z"/><path d="M38 52 C40 40 44 30 50 22 C48 32 46 42 42 52 Z"/></g>`,
  eclipse: c => `<circle cx="32" cy="34" r="18" fill="${c}"/><circle cx="37.5" cy="30" r="15" fill="#000d"/><circle cx="20" cy="46" r="2" fill="${c}"/>`,
  // troop sigils
  crow: c => `<path fill="${c}" d="M10 40 C16 36 22 34 27 34 L33 26 C35 22 39 20 43 21 L50 19 L46 24 C48 27 47 31 44 34 L40 38 L44 50 L40 50 L36 40 L32 41 L33 50 L29 50 L28 41 C22 42 16 42 10 40 Z"/><circle cx="42" cy="24.5" r="1.4" fill="#0009"/>`,
  anchor: c => `<g fill="none" stroke="${c}" stroke-width="4.2" stroke-linecap="round"><circle cx="32" cy="17" r="4.5"/><path d="M32 22 V54 M22 30 H42"/><path d="M14 40 C16 50 24 55 32 55 C40 55 48 50 50 40"/></g><path fill="${c}" d="M10 42 L14 35 L18 42 Z M46 42 L50 35 L54 42 Z"/>`,
  bridge: c => `<path fill="${c}" d="M8 44 H56 V49 H51 C51 41 45 36 39 36 C35 36 33 38 32 40 C31 38 29 36 25 36 C19 36 13 41 13 49 H8 Z"/>
    <path fill="${c}" d="M20 33 C17 28 21 24 20 18 C24 22 25 26 24 30 C26 28 26 25 25 22 C29 26 29 31 26 34 Z M34 33 C31 27 36 22 34 14 C39 19 40 25 38 30 C40 28 41 25 40 21 C44 26 44 31 40 34 Z"/>`,
  boar: c => `<path fill="${c}" d="M12 30 L20 22 L22 15 L27 21 C30 20 34 20 37 21 L42 15 L44 22 L50 28 C53 33 53 39 50 43 L47 49 C45 52 41 53 38 52 L36 56 L28 56 L26 52 C23 53 19 52 17 49 L14 43 C11 39 10 34 12 30 Z"/>
    <path fill="#000a" d="M22 33 L28 35 L25 37 Z M42 33 L36 35 L39 37 Z"/><ellipse cx="32" cy="48" rx="6" ry="4" fill="#0008"/>
    <path fill="#fffd" d="M24 46 C21 44 20 41 21 38 C23 41 24 43 26 44 Z M40 46 C43 44 44 41 43 38 C41 41 40 43 38 44 Z"/>`,
  tear: c => `<path fill="${c}" d="M32 12 C38 24 46 32 46 41 C46 49 40 55 32 55 C24 55 18 49 18 41 C18 32 26 24 32 12 Z"/><path fill="#0006" d="M26 41 C26 47 29 50 33 51 C28 51 23 47 24 41 Z"/>`,
  flint: c => `<path fill="${c}" d="M32 8 C38 16 42 28 41 40 L36 46 L36 56 L28 56 L28 46 L23 40 C22 28 26 16 32 8 Z"/>
    <path stroke="#0007" stroke-width="1.4" fill="none" d="M32 12 L29 20 L34 26 L29 33 L34 39 M28 46 H36"/>`,
};

// unit class icons (drawn in one colour on a dark tile)
const C = {
  inf: c => `<circle cx="24" cy="38" r="12" fill="none" stroke="${c}" stroke-width="4"/><circle cx="24" cy="38" r="3.5" fill="${c}"/>
    <path stroke="${c}" stroke-width="4.5" stroke-linecap="round" d="M30 32 L50 12"/><path stroke="${c}" stroke-width="3.5" stroke-linecap="round" d="M33 23 L41 31"/>`,
  hvy: c => `<path fill="${c}" d="M16 14 H48 V34 C48 46 40 53 32 57 C24 53 16 46 16 34 Z"/><path fill="#000a" d="M30 14 H34 V56 L32 57 L30 56 Z M16 28 H48 V32 H16 Z"/>`,
  war: c => `<path stroke="${c}" stroke-width="4.5" stroke-linecap="round" d="M22 56 L40 14"/>
    <path fill="${c}" d="M36 10 C44 10 52 16 54 26 C48 24 43 25 39 28 L35 24 C37 19 37 14 36 10 Z"/>`,
  rng: c => `<path fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" d="M20 10 C38 20 38 44 20 54"/><path stroke="${c}" stroke-width="1.8" d="M20 10 L20 54"/>
    <path stroke="${c}" stroke-width="3.2" stroke-linecap="round" d="M14 32 H50"/><path fill="${c}" d="M50 26 L58 32 L50 38 Z"/><path stroke="${c}" stroke-width="2.4" d="M14 32 L9 27 M14 32 L9 37"/>`,
  cav: c => `<path fill="${c}" d="M20 56 C19 46 21 38 26 31 C22 30 18 28 16 24 C21 25 24 24 27 21 L30 12 L34 18 C42 18 49 24 50 34 L52 44 C50 47 46 47 44 44 L41 37 C39 42 39 48 41 56 Z"/><circle cx="36" cy="25" r="2" fill="#000b"/>`,
  sap: c => `<circle cx="30" cy="40" r="15" fill="${c}"/><rect x="25" y="20" width="10" height="7" rx="1.5" fill="${c}"/>
    <path fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" d="M30 21 C32 14 38 12 42 14"/><path fill="${c}" d="M45 6 L47 12 L53 10 L48 14 L52 19 L46 16 L43 21 L43 15 L37 14 L43 12 Z"/>`,
  mag: c => `<path fill="${c}" d="M32 6 L36 26 L56 30 L36 34 L32 56 L28 34 L8 30 L28 26 Z"/><circle cx="48" cy="12" r="3" fill="${c}"/><circle cx="15" cy="48" r="2.4" fill="${c}"/>`,
  eli: c => `<path fill="${c}" d="M16 40 C16 26 22 18 32 18 C42 18 48 26 48 40 V50 H40 V42 H24 V50 H16 Z"/><path fill="#000a" d="M22 32 H42 V36 H34 V44 H30 V36 H22 Z"/>
    <path fill="${c}" d="M30 18 C28 12 31 7 38 6 C44 6 50 9 52 15 C47 13 41 13 34 18 Z"/>`,
  hor: c => `<path stroke="${c}" stroke-width="4" stroke-linecap="round" d="M32 58 V24"/><path fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" d="M20 8 V18 C20 24 25 26 32 26 C39 26 44 24 44 18 V8 M32 8 V26"/>`,
  fly: c => `<ellipse cx="32" cy="34" rx="3.5" ry="16" fill="${c}"/><path fill="${c}" d="M30 28 C22 18 12 16 6 20 C10 26 20 30 30 31 Z M34 28 C42 18 52 16 58 20 C54 26 44 30 34 31 Z"/>
    <path fill="${c}" opacity=".75" d="M30 35 C22 38 14 44 12 50 C20 50 27 44 30 38 Z M34 35 C42 38 50 44 52 50 C44 50 37 44 34 38 Z"/>`,
  mon: c => S.claw(c),
};

export function classSVG(cls, col = '#f1e4c4', size = 20) {
  const f = C[cls] || C.inf;
  return `<svg width="${size}" height="${size}" viewBox="4 4 56 56" xmlns="http://www.w3.org/2000/svg">${f(col)}</svg>`;
}
export function classTile(cls, size = 22) {   // icon on a dark rounded tile, as used in lists
  const f = C[cls] || C.inf;
  return `<svg class="ctile" width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="62" height="62" rx="12" fill="#1c1610" stroke="#d6ac5c" stroke-opacity=".55" stroke-width="2"/>
    <g transform="translate(32 32) scale(.8) translate(-32 -32)">${f('#f1e4c4')}</g></svg>`;
}

export function symbolSVG(sym, col, size = 40) {
  const f = S[sym] || S.star;
  return `<svg width="${size}" height="${size}" viewBox="4 6 56 56" xmlns="http://www.w3.org/2000/svg">${f(col)}</svg>`;
}

export function shieldSVG(emblem, size = 28, color) {
  const [sym, bg, fg] = emblem || ['star', '#222', '#ccc'];
  const f = S[sym] || S.star;
  const w = size, h = Math.round(size * 1.12);
  return `<svg class="shield" width="${w}" height="${h}" viewBox="0 0 64 72" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 5 H60 V34 C60 53 47 63 32 70 C17 63 4 53 4 34 Z" fill="${bg}" stroke="${color || fg}" stroke-width="3.5"/>
    <path d="M9 9.5 H55 V34 C55 50 44 58.5 32 64.5 C20 58.5 9 50 9 34 Z" fill="none" stroke="${color || fg}" stroke-opacity=".35" stroke-width="1.5"/>
    <g transform="translate(32 35) scale(.78) translate(-32 -34)">${f(fg)}</g></svg>`;
}

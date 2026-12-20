// Nationalteams mit Heim- und Auswärtstrikot. Nur Länderfarben, keine Logos oder Verbandsnamen.

const K = (shirt, shorts, socks, trim, pattern = null, color2 = null) => ({ shirt, shorts, socks, trim, pattern, color2 });

export const NATIONS = [
  { id: 'aut', name: 'Österreich', short: 'AUT', home: K(0xd81e2c, 0xffffff, 0xd81e2c, 0xffffff), away: K(0xffffff, 0x1a1a1a, 0xffffff, 0xd81e2c) },
  { id: 'ger', name: 'Deutschland', short: 'GER', home: K(0xf4f4f4, 0x141414, 0xf4f4f4, 0x141414), away: K(0x1d2b22, 0x1d2b22, 0x1d2b22, 0xe6007e) },
  { id: 'sui', name: 'Schweiz', short: 'SUI', home: K(0xd52b1e, 0xffffff, 0xd52b1e, 0xffffff), away: K(0xffffff, 0xffffff, 0xd52b1e, 0xd52b1e) },
  { id: 'ita', name: 'Italien', short: 'ITA', home: K(0x1f5fbf, 0xffffff, 0x1f5fbf, 0xffffff), away: K(0xffffff, 0x1f5fbf, 0xffffff, 0x1f5fbf) },
  { id: 'esp', name: 'Spanien', short: 'ESP', home: K(0xc8102e, 0x1b2a6b, 0x1b2a6b, 0xf1bf00), away: K(0xf3ead2, 0xf3ead2, 0xf3ead2, 0xc8102e) },
  { id: 'fra', name: 'Frankreich', short: 'FRA', home: K(0x1e2d64, 0xffffff, 0xd2232a, 0xffffff), away: K(0xffffff, 0x1e2d64, 0xffffff, 0xd2232a) },
  { id: 'eng', name: 'England', short: 'ENG', home: K(0xffffff, 0x1b2a5c, 0xffffff, 0xd2232a), away: K(0xd2232a, 0xd2232a, 0xd2232a, 0xffffff) },
  { id: 'ned', name: 'Niederlande', short: 'NED', home: K(0xff7a00, 0x141414, 0xff7a00, 0x141414), away: K(0x1a2a6c, 0x1a2a6c, 0x1a2a6c, 0xff7a00) },
  { id: 'por', name: 'Portugal', short: 'POR', home: K(0x9c1a24, 0x1d6b35, 0x9c1a24, 0xd4af37), away: K(0xf1f1f1, 0x1d6b35, 0xf1f1f1, 0x9c1a24) },
  { id: 'bel', name: 'Belgien', short: 'BEL', home: K(0xb5121b, 0xb5121b, 0xb5121b, 0xf1bf00), away: K(0x8fd0f5, 0x8fd0f5, 0x8fd0f5, 0x141414) },
  { id: 'cro', name: 'Kroatien', short: 'CRO', home: K(0xd8212a, 0xffffff, 0x1f3f8c, 0x1f3f8c, 'checks', 0xffffff), away: K(0x1f3f8c, 0x1f3f8c, 0x1f3f8c, 0xd8212a) },
  { id: 'bra', name: 'Brasilien', short: 'BRA', home: K(0xffd500, 0x1f4fb3, 0xffffff, 0x1a8f3a), away: K(0x1f4fb3, 0xffffff, 0x1f4fb3, 0xffd500) },
  { id: 'arg', name: 'Argentinien', short: 'ARG', home: K(0x75b2dd, 0x1a1a3a, 0xffffff, 0x1a1a3a, 'stripes', 0xffffff), away: K(0x1a1a3a, 0x1a1a3a, 0x1a1a3a, 0x75b2dd) },
  { id: 'usa', name: 'USA', short: 'USA', home: K(0xffffff, 0x1b2a5c, 0xffffff, 0xd2232a), away: K(0x1b2a5c, 0x1b2a5c, 0x1b2a5c, 0xd2232a) },
  { id: 'jpn', name: 'Japan', short: 'JPN', home: K(0x1c2f80, 0xffffff, 0x1c2f80, 0xd2232a), away: K(0xffffff, 0xffffff, 0xffffff, 0x1c2f80) },
];

const GK_COLORS = [0x2bb24c, 0xf2c418, 0x8a2be2, 0xff5fa2, 0x222222, 0x00b5b8, 0xff8c1a];

// Die beiden aktiven Teams; werden beim Spielstart befüllt.
export const TEAMS = [{}, {}];

const rgb = (c) => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
function dist(a, b) {
  const x = rgb(a), y = rgb(b);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}
const hex = (c) => '#' + c.toString(16).padStart(6, '0');
const lum = (c) => { const [r, g, b] = rgb(c); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };

// Zwei Trikots "beißen" sich, wenn Hemd- oder Hosenfarben zu ähnlich sind
function clash(a, b) {
  return dist(a.shirt, b.shirt) < 150 || (dist(a.shirt, b.shirt) < 230 && dist(a.shorts, b.shorts) < 120);
}

export function nation(id) { return NATIONS.find((n) => n.id === id) || NATIONS[0]; }

export function applyTeams(id0, id1) {
  const n0 = nation(id0), n1 = nation(id1);
  const combos = [[n0.home, n1.home], [n0.home, n1.away], [n0.away, n1.home], [n0.away, n1.away]];
  const [k0, k1] = combos.find(([a, b]) => !clash(a, b)) || combos[1];
  const used = [k0.shirt, k1.shirt, k0.color2 || k0.shirt, k1.color2 || k1.shirt];
  const gk = [];
  for (let t = 0; t < 2; t++) {
    let best = GK_COLORS[0], bs = -1;
    for (const c of GK_COLORS) {
      const s = Math.min(...used.map((u) => dist(u, c)), ...gk.map((g) => dist(g, c)));
      if (s > bs) { bs = s; best = c; }
    }
    gk.push(best);
  }
  [[n0, k0], [n1, k1]].forEach(([n, k], t) => {
    // Textfarbe für HUD/Minikarte: dunkle Trikots über die Zierfarbe aufhellen
    let css = k.shirt;
    if (lum(css) < 0.22) css = k.trim;
    Object.assign(TEAMS[t], { id: n.id, name: n.name, short: n.short, kit: k, gk: gk[t], css: hex(css) });
  });
  return TEAMS;
}

export function swatch(n) {
  const k = n.home;
  const a = hex(k.shirt), b = hex(k.color2 || k.shorts);
  return `linear-gradient(135deg, ${a} 0 55%, ${b} 55% 100%)`;
}

applyTeams('aut', 'ger');

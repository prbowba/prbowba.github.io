// Moteur de génération des questions (QCM) – helpers globaux
const Q = {};
const ri = (a, b, s = 1) => { const n = Math.round((b - a) / s); return +(a + s * Math.floor(Math.random() * (n + 1))).toFixed(6); };
const cosd = x => { const c = Math.cos(x * Math.PI / 180); return Math.abs(c) < 1e-12 ? 0 : c; };
const sind = x => { const s = Math.sin(x * Math.PI / 180); return Math.abs(s) < 1e-12 ? 0 : s; };
const pick = a => a[Math.floor(Math.random() * a.length)];
function fx(x, sig) {
  // sans précision demandée (données de l'énoncé) : valeur entière complète, sinon 4 chiffres significatifs
  if (sig === undefined) { sig = Number.isInteger(x) && Math.abs(x) < 1e6 ? 6 : 4; }
  if (!isFinite(x)) return String(x);
  if (x === 0) return "0";
  const ax = Math.abs(x);
  let s;
  if (ax >= 1e6 || ax < 1e-3) {
    const e = Math.floor(Math.log10(ax)), m = +(x / 10 ** e).toPrecision(sig);
    s = String(m).replace(".", ",") + " × 10^" + e;
    return s.replace("^", "<sup>").replace(/$/, "</sup>");
  }
  s = String(+x.toPrecision(sig));
  if (s.includes("e")) s = String(+x.toFixed(6));
  const [i, d] = s.split(".");
  const ig = i.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return d ? ig + "," + d : ig;
}
// Question numérique : valeur juste + distracteurs (valeurs), unité
function N(q, v, u, ds, sig = 3) {
  // valeur exacte à 4 chiffres : on ne l'arrondit pas
  if (sig === 3 && Math.abs(+v.toPrecision(4) - v) < 1e-9 * Math.abs(v)) sig = 4;
  const fm = x => fx(x, sig) + (u ? " " + u : "");
  const c = fm(v), out = [c], cnt = !u && Number.isInteger(v) && Math.abs(v) < 1000 && /[Cc]ombien (de|d'|en|y) |[Nn]ombre /.test(q);
  const nd = ds.length;
  let i = 0;
  for (const d of ds.concat([v * 2, v / 2, v * 10, v / 10, v * 1.5, v * 0.75, v + 1, v * 3, v + 2, v + 3, v - 1, v + 4, v + 5, v + 6])) {
    if (out.length >= 4) break;
    i++;
    if (cnt && (!Number.isInteger(d) || d < 0)) continue;
    // pas de réponse fausse presque égale à la bonne
    if (Math.abs(d - v) < 0.025 * Math.abs(v) && !(Number.isInteger(d) && Number.isInteger(v))) continue;
    if (i > nd && v > 0 && d <= 0) continue;
    if (!isFinite(d) || d === 0 && v !== 0) continue;
    const s = fm(d);
    if (!out.includes(s)) out.push(s);
  }
  return { q, a: out };
}
// Question à choix texte
function T(q, c, ws) { const out = [c]; for (const w of ws) if (out.length < 4 && !out.includes(w)) out.push(w); return { q, a: out }; }
// Corrigé d'une question de calcul : § est remplacé par la réponse juste
function XQ(it, e) { it.e = e.replace(/§/g, () => it.a[0] + '.'); return it; }
// Une banque de chapitre : concepts c = [[q, juste, faux1, faux2, faux3], ...], générateurs g = [fn, ...]
function chap(c, g) { return { c, g }; }
// Mise en forme finale : virgule décimale, exposants, signe moins, degrés
const SUP={"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹"};
function frac(t, prod) { // prod : tout le produit passe au numérateur (corrigés)
  const F = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  // enlève les parenthèses qui entourent toute l'expression
  const bare = x => { x = x.trim(); if (x[0] !== "(" || x.slice(-1) !== ")") return x; let d = 0; for (let i = 0; i < x.length; i++) { if (x[i] === "(") d++; if (x[i] === ")") d--; if (!d && i < x.length - 1) return x; } return x.slice(1, -1); };
  t = String(t).replace(/<span class="rt">((?:[^<]|<\/?su[bp]>)*)<\/span>/g, "\uE000$1\uE001")
    .replace(/(d(?:\[[^\]]*\]|[A-Za-zΦ²]{1,2}))\/(dt|dx)/g, (m, a, b) => F(a, b))
    .replace(/1\/\(([^()]*)\)/g, (m, a) => F("1", a))
    .replace(/\((t)\/(τ)\)/g, (m, a, b) => "(" + F(a, b) + ")")
    .replace(/\bf\/m\b/g, F("f", "m"))
    .replace(/e\^\(([^()]*)\)/g, (m, a) => "e<sup>" + a.replace(/(\S)\/(\S)/, (n, x, y) => F(x, y)) + "</sup>");
  let g = 0;
  for (let i; (i = t.indexOf(" / ")) >= 0 && g++ < 20;) {
    let d = 0, a = i;
    const words = /^\(?[a-zé]{4,}/.test(t.slice(i + 3));
    while (a > 0) {
      const c = t[a - 1];
      if (c === ")" || c === "\uE001") d++;
      if (c === "(" || c === "\uE000") { if (!d) break; d--; }
      if (!d && ("=,;:≥≤<>→≈⇄".includes(c) && !(c === "<" && /^<\/?[a-z]/.test(t.slice(a - 1))) && !(c === ">" && /<\/?[a-z][^<>]*$/.test(t.slice(0, a - 1))) && !(c === "," && /\d/.test(t[a] || "") && /\d/.test(t[a - 2] || "")) && !(c === "=" && /class$/.test(t.slice(0, a - 1))) || c === " " && !words && /(^|[\s(])(?!sin|cos|tan|ln|log)[A-Za-zéèàêç']*[a-zéèàê]{2}$|(^|\s)[a-zà]$|[.:]$/.test(t.slice(0, a - 1)) && !/\s[a-zA-Z]$|^[a-zA-Z]$/.test(t.slice(0, a - 1)) || c === " " && (prod ? "+−±" : "+−×±").includes(t[a - 2] || "#") && t[a - 3] === " ")) break;
      a--;
    }
    let b = i + 3; d = 0;
    while (b < t.length) {
      const c = t[b];
      if (c === "(" || c === "\uE000") d++;
      if (c === ")" || c === "\uE001") { if (!d) break; d--; }
      if (!d && c === "." && !/\S/.test(t[b + 1] || "")) break;
      if (!d && c === " " && /\d$/.test(t.slice(0, b)) && /^ \d{3}(?!\d)/.test(t.slice(b))) { b++; continue; }
      if (!d && c === " " && !words && !/^(ln|sin|cos|tan)$/.test(t.slice(i + 3, b))) break;
      if (!d && words && /^ (?:[=≈+−×<>] |est |et |donc )/.test(t.slice(b))) break;
      if (!d && ",;".includes(c) && !/\d/.test(t[b + 1] || "")) break;
      b++;
    }
    const L = t.slice(a, i), pre = L.match(/^\s*/)[0];
    t = t.slice(0, a) + pre + F(bare(L), bare(t.slice(i + 3, b))) + t.slice(b);
  }
  const SQ = '<span class="sq"><svg viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true"><path d="M3 125 26 110 60 192 100 8"/></svg><span class="rt">';
  return t.replace(/√?\uE000/g, SQ).replace(/\uE001/g, "</span></span>");
}
function norm(t, prod) {
  t = String(t).replace(/([+−] )1 (t²?)(?= )/g, "$1$2").replace(/= 1 cos/g, "= cos");
  return frac(t, prod)
    .replace(/(\d)\.(\d)/g, "$1,$2")
    .replace(/⁻(\d+)/g, (m, d) => "⁻" + d.replace(/\d/g, c => SUP[c]))
    .replace(/(\d) °(?!C)/g, "$1°")
    .replace(/(^|[\s(>=])-(\d)/g, "$1−$2")
    .replace(/([A-Za-zτΠωρεμ])_([A-Z]\/[A-Z]|[A-Za-zéℓ]+)/g, "$1<sub>$2</sub>");
}
// Tirage d'un QCM de n questions
function draw(ch, n = 10) {
  const out = [], seen = new Set(), used = new Map();
  const nc = Math.min(ch.c.length, ch.g.length ? Math.round(n * 0.4) : n);
  const cs = ch.c.slice().sort(() => Math.random() - 0.5).slice(0, nc);
  for (const x of cs) { out.push({ q: x[0], a: x.slice(1), e: x.e }); seen.add(x[0]); }
  // au plus 2 questions du même modèle de calcul, puis on complète avec les questions de cours
  let guard = 0;
  while (out.length < n && guard++ < 400) {
    const free = ch.g.filter(f => (used.get(f) || 0) < 2);
    if (!free.length) break;
    const fn = pick(free), it = fn();
    used.set(fn, (used.get(fn) || 0) + 1);
    if (seen.has(it.q) || it.a.length < 4) continue;
    seen.add(it.q); out.push(it);
  }
  for (const x of ch.c.slice().sort(() => Math.random() - 0.5)) {
    if (out.length >= n) break;
    if (!seen.has(x[0])) { seen.add(x[0]); out.push({ q: x[0], a: x.slice(1), e: x.e }); }
  }
  return out.map(it => ({ q: norm(it.q), a: it.a.map(norm), e: it.e || '' })).sort(() => Math.random() - 0.5);
}

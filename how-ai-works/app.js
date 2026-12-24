const $ = id => document.getElementById(id);
/* Gradient descent on loss = (w - 3)^2 */
let w = -2, steps = 0;
const gx = v => 300 + (v - 3) * 48;
// Low error sits at the bottom of the drawing.
const cy = v => 215 - Math.min(200, (v - 3) ** 2 * 6);
function drawGD() {
  const line = Array.from({ length: 111 }, (_, i) => { const v = -2.5 + i * 0.1; return `${gx(v).toFixed(1)},${cy(v).toFixed(1)}`; }).join(' ');
  const shown = Math.max(-2.7, Math.min(8.7, w));
  $('gd').innerHTML = `<polyline points="${line}" fill="none" stroke="#5b51ee" stroke-width="3"/><line x1="300" y1="215" x2="300" y2="228" stroke="#00705d" stroke-width="2"/><text x="308" y="236" font-size="14" fill="#00705d">best weight = 3</text><circle cx="${gx(shown)}" cy="${cy(shown)}" r="10" fill="#c2410c"/>`;
  const loss = (w - 3) ** 2;
  $('gout').textContent = `Step ${steps}: weight ${w.toFixed(2)}, error ${loss.toFixed(2)}. ` + (loss < 0.01 ? 'It has settled at the lowest error.' : loss > 25.01 ? 'The error is growing: the learning rate is too large.' : '');
}
function gstep(n) { for (let i = 0; i < n; i++) { w -= +$('lr').value * 2 * (w - 3); steps++; } drawGD(); }
$('gstep').onclick = () => gstep(1); $('grun').onclick = () => gstep(10);
$('greset').onclick = () => { w = -2; steps = 0; drawGD(); };
$('lr').oninput = e => { $('lrv').textContent = (+e.target.value).toFixed(2); }; drawGD();

/* Toy tokeniser */
function tokenise(text) {
  return (text.match(/\p{L}[\p{L}\p{M}]*|\p{N}+|[^\s\p{L}\p{N}]/gu) || []).flatMap(word => {
    const m = word.match(/^(.{3,}?)(ing|tion|ibly|ably|ness|ment|ers|ed|ly|s)$/i), parts = m ? [m[1], m[2]] : [word];
    return parts.flatMap(p => [...p].length > 7 ? [[...p].slice(0, 5).join(''), [...p].slice(5).join('')] : [p]);
  });
}
function drawTokens() {
  const t = tokenise($('tokin').value), box = $('tokout'); box.replaceChildren();
  t.forEach(x => { const s = document.createElement('span'); s.textContent = x; box.append(s); });
  const p = document.createElement('p'); p.textContent = t.length ? `${t.length} tokens in this toy example.` : 'Type something to see its tokens.'; box.append(p);
}
$('tokin').oninput = drawTokens; drawTokens();

/* Embedding map */
const pts = [['personal loan', 110, 70], ['borrow money', 190, 115], ['credit card', 90, 145], ['train ticket', 440, 60], ['book a flight', 500, 110], ['hotel stay', 420, 140], ['mango juice', 260, 235], ['ripe banana', 350, 265], ['fruit salad', 370, 215]];
function drawEmb(a) {
  const near = pts.map((p, i) => [Math.hypot(p[1] - pts[a][1], p[2] - pts[a][2]), i]).sort((x, y) => x[0] - y[0]).slice(1, 3).map(x => x[1]);
  $('emb').innerHTML = near.map(i => `<line x1="${pts[a][1]}" y1="${pts[a][2]}" x2="${pts[i][1]}" y2="${pts[i][2]}" stroke="#00705d" stroke-width="2"/>`).join('') +
    pts.map((p, i) => `<g tabindex="0" role="button" aria-pressed="${i === a}" aria-label="${p[0]}" data-i="${i}"><circle cx="${p[1]}" cy="${p[2]}" r="22" fill="transparent"/><circle cx="${p[1]}" cy="${p[2]}" r="${i === a ? 11 : 8}" fill="${i === a ? '#c2410c' : near.includes(i) ? '#00705d' : '#8f8ab8'}"/><text x="${p[1]}" y="${p[2] - 16}" text-anchor="middle" font-size="16" fill="#1a1733" stroke="#fff" stroke-width="4" paint-order="stroke">${p[0]}</text></g>`).join('');
  $('embout').textContent = `Closest to “${pts[a][0]}”: ${near.map(i => pts[i][0]).join(' and ')}.`;
}
const pick = e => { const g = e.target.closest('[data-i]'); if (g) { drawEmb(+g.dataset.i); $('emb').querySelector(`[data-i="${g.dataset.i}"]`).focus(); } };
$('emb').onclick = pick; $('emb').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } }; drawEmb(0);

/* Temperature: softmax(score / T) */
const words = [['call', 3.2], ['remind', 2.9], ['offer', 2.2], ['wait', 1.4], ['sing', -0.5]];
const probs = () => { const t = +$('temp').value, e = words.map(x => Math.exp((x[1] - 3.2) / t)), s = e.reduce((a, b) => a + b); return e.map(x => x / s); };
function drawBars(on = -1) {
  $('tv').textContent = (+$('temp').value).toFixed(1);
  $('bars').innerHTML = probs().map((p, i) => `<div class="b ${i === on ? 'on' : ''}"><span>${words[i][0]}</span><i style="width:${p * 100}%"></i><span>${(p * 100).toFixed(p < 0.01 ? 1 : 0)}%</span></div>`).join('');
}
$('temp').oninput = () => { drawBars(); $('picked').textContent = ''; };
$('sample').onclick = () => { let r = Math.random(), i = 0; const p = probs(); while (i < p.length - 1 && (r -= p[i]) > 0) i++; drawBars(i); $('picked').textContent = `Picked “${words[i][0]}”. The model would now add it and score the next word.`; };
drawBars();

/* Quiz */
$('qf').onsubmit = e => {
  e.preventDefault(); let right = 0; const sets = [...document.querySelectorAll('fieldset')];
  sets.forEach(f => { const c = f.querySelector(':checked'), ok = c && c.value === f.dataset.a, fb = f.querySelector('.fb'); if (ok) right++;
    fb.dataset.t ??= fb.textContent; fb.hidden = false; fb.textContent = (ok ? 'Correct. ' : c ? 'Not quite. ' : 'Not answered. ') + fb.dataset.t; fb.style.color = ok ? '#00705d' : '#a03a00'; });
  $('score').textContent = `${right} of ${sets.length} correct`;
};
/* Current chapter */
const links = [...document.querySelectorAll('.toc a')];
const obs = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(l => l.getAttribute('href') === `#${x.target.id}` ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); }), { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('main section').forEach(s => obs.observe(s));

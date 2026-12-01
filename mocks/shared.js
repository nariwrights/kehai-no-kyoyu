// モック共通データと気配図の描画（本実装でも同じ符号化を使う）
const TAGS = {
  goods: { label: 'グッズ交換', color: '#E4572E', main: true },
  photo: { label: '写真を頼みたい', color: '#2563EB', main: true },
  info: { label: '情報交換', color: '#8B3FA8', main: true },
  talk: { label: '推し語り', color: '#E89AB4' },
  kanso: { label: '感想を話したい', color: '#E9B97F' },
  together: { label: '一緒に回りたい', color: '#9FA3D9' },
  fukyo: { label: '布教したい', color: '#7DBBC8' },
  mattari: { label: 'まったり', color: '#BDB5A8' },
};
const SIG = {
  ok: { label: '話しかけてOK', ring: '#0E9F4E' },
  nervous: { label: 'ちょっと緊張', ring: '#B07D1F' },
  watch: { label: '見てるだけ', ring: null },
  focus: { label: '集中したい', ring: null },
};
// 12人（あなた含む）。座標は 0..1
const PEOPLE = [
  { x: .16, y: .22, tag: 'goods', sig: 'ok', me: true },
  { x: .40, y: .10, tag: 'goods', sig: 'ok' },
  { x: .66, y: .28, tag: 'goods', sig: 'ok' },
  { x: .90, y: .64, tag: 'goods', sig: 'nervous' },
  { x: .34, y: .55, tag: 'talk', sig: 'ok' },
  { x: .58, y: .58, tag: 'talk', sig: 'watch' },
  { x: .62, y: .92, tag: 'talk', sig: 'ok' },
  { x: .90, y: .10, tag: 'photo', sig: 'ok' },
  { x: .10, y: .88, tag: 'photo', sig: 'focus' },
  { x: .36, y: .92, tag: 'info', sig: 'nervous' },
  { x: .84, y: .38, tag: 'kanso', sig: 'watch' },
  { x: .08, y: .56, tag: 'mattari', sig: 'ok' },
];

function drawField(el, opt = {}) {
  const W = opt.w || 340, H = opt.h || 260, R = opt.r || 17;
  const bg = opt.bg || '#fff', meEdge = opt.meEdge || '#111';
  const pad = R + 10;
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" role="img" aria-label="会場の気配：12人">`;
  PEOPLE.forEach(p => {
    const cx = pad + p.x * (W - pad * 2), cy = pad + p.y * (H - pad * 2);
    const t = TAGS[p.tag], g = SIG[p.sig];
    if (g.ring) s += `<circle cx="${cx}" cy="${cy}" r="${R + 6}" fill="none" stroke="${g.ring}" stroke-width="${p.sig === 'ok' ? 4 : 3}"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${t.color}" ${p.me ? `stroke="${meEdge}" stroke-width="4"` : ''}/>`;
    if (p.me) {
      s += `<rect x="${cx - 24}" y="${cy + R + 10}" width="48" height="20" rx="4" fill="${meEdge}"/>`;
      s += `<text x="${cx}" y="${cy + R + 24.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${bg}">あなた</text>`;
    }
  });
  el.innerHTML = s + '</svg>';
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-field]').forEach(el => drawField(el, JSON.parse(el.dataset.field || '{}')));
});

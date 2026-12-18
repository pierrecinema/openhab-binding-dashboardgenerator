/*
 * Design engine of the Dashboard Generator.
 * Builds the 20 layout designs from plain openHAB components (div, Label, oh-link) with one shared stylesheet.
 * The preview renders exactly the same component tree with the same stylesheet, so preview and page match.
 */
var DG = (function () {
'use strict';
const SHIELD = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'/%3E%3C/svg%3E\")";
const XS = '.dg-hrow{flex-wrap:wrap}.dg-hrow>.dg-pills{flex-basis:100%}.dg-pg{--p:16px;--c:2}.dg-big{font-size:32px}.dg-xs1{--c:1}.dg-xs2{--c:2}.dg-two,.dg-split{grid-template-columns:minmax(0,1fr)!important}.dg-stk{display:flex!important;flex-direction:column}.dg-fl.dg-wr{flex-wrap:wrap}.dg-plan{grid-template-columns:repeat(2,minmax(0,1fr))}.dg-side{flex-direction:row!important;flex-wrap:wrap}.dg-hxs{display:none!important}.dg-oxs{display:flex!important}.dg-zh{font-size:26px!important}.dg-edbig{font-size:72px!important}.dg-edl{font-size:22px!important}.dg-edcols{columns:auto!important}.dg-mbig{font-size:38px!important}.dg-mtx{font-size:17px!important}.dg-h40{font-size:28px!important}.dg-fc1{--fc:1!important}.dg-fc2{--fc:2!important}';
const NAR = '.dg-pg{--c:3}.dg-nar2{--c:2}.dg-nar3{--c:3}.dg-nar4{--c:4}.dg-two,.dg-split{grid-template-columns:minmax(0,1fr)!important}.dg-stk{display:flex!important;flex-direction:column}.dg-fl.dg-wr{flex-wrap:wrap}.dg-side{flex-direction:row!important;flex-wrap:wrap}.dg-edcols{columns:auto!important}';
const CSS = [
'.dg-root{container-type:inline-size;container-name:dg;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:15px;line-height:1.3;color:#1c1c1e;text-align:left;-webkit-font-smoothing:antialiased}',
'.dg-lk{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:left;transform:none;height:auto;line-height:inherit;font-size:inherit;font-weight:inherit;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;position:relative;box-sizing:border-box}',
'.dg-root *{box-sizing:border-box}.dg-root a{text-decoration:none}',
'.dg-pg{--p:36px;--c:4;min-height:100%;padding:var(--p);display:flex;flex-direction:column;gap:calc(var(--p) * .6)}',
'.dg-h1{font-size:2em;font-weight:700;margin:0;line-height:1.15}.dg-h2{font-size:1.5em;font-weight:700;margin:0;line-height:1.2}.dg-b{font-weight:700}',
'.dg-grid{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:12px}.dg-c1{--c:1}.dg-c2{--c:2}.dg-c3{--c:3}.dg-c4{--c:4}.dg-c5{--c:5}.dg-c7{--c:7}',
'.dg-pill{display:inline-flex;flex-direction:row;align-items:center;gap:6px;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:600;background:rgba(255,255,255,.75);white-space:nowrap}',
'.dg-pills{display:flex;gap:8px;flex-wrap:wrap}.dg-oxs{display:none!important}',
'.dg-cap{font-size:12.5px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;opacity:.65}',
'.dg-rt{border-radius:22px;padding:16px 18px;min-height:112px;display:flex;flex-direction:column;justify-content:space-between;background:#fff}',
'.dg-rt .dg-rtt{font-size:28px;font-weight:700;letter-spacing:-.6px;color:#8a857e}.dg-rt .dg-rtn{font-size:16px;font-weight:700;line-height:1.15}.dg-rt .dg-rts{font-size:13px;color:#6b6762;margin-top:2px}',
'.dg-rt.dg-on{background:linear-gradient(160deg,#ffe9b8,#ffd278)}.dg-rt.dg-on .dg-rtt{color:#1c1c1e}.dg-rt.dg-on .dg-rts{color:#5b4a1c}',
'.dg-dk .dg-rt{background:rgba(255,255,255,.1);color:#fff}.dg-dk .dg-rt .dg-rtt{color:#c9c9d6}.dg-dk .dg-rt .dg-rts{color:#b6b6c6}',
'.dg-dk .dg-rt.dg-on{background:linear-gradient(160deg,#ffd98a,#f0a93e);color:#2b1d05}.dg-dk .dg-rt.dg-on .dg-rtt{color:#2b1d05}.dg-dk .dg-rt.dg-on .dg-rts{color:#5b4a1c}',
'.dg-sbtn{display:flex;flex-direction:row;align-items:center;border:0;border-radius:16px;padding:14px 18px;font-size:15px;font-weight:600;background:#fff;color:#1c1c1e;text-align:left;min-height:48px;line-height:1.3}.dg-sbtn.dg-dark{background:#1c1c1e;color:#fff}.dg-sbtn.dg-ctr{justify-content:center;text-align:center}',
'.dg-glass{background:rgba(255,255,255,.14);color:#fff}',
'.dg-sec{border-radius:22px;padding:16px 18px;background:#1c1c1e;color:#fff;display:flex;flex-direction:row;align-items:center;gap:12px;min-height:84px}.dg-sec .dg-secb{display:block;font-size:16px;font-weight:700}.dg-sec .dg-secs{font-size:13px;color:#c3c3ca}',
'.dg-ic{display:block;width:28px;height:28px;flex:0 0 28px;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}.dg-ic-shield{--m:' + SHIELD + ';color:#6ee08a}',
'.dg-bar{height:8px;border-radius:4px;background:#ece8dd;overflow:hidden}.dg-bar .dg-bi{display:block;height:100%;background:#e0a23a;border-radius:4px}',
'.dg-row{display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:10px}.dg-row>*{min-width:0;overflow-wrap:anywhere}.dg-card{min-width:0;overflow:hidden}',
'.dg-ph{background:linear-gradient(135deg,var(--h),#3a3430);position:relative;color:#fff}',
'.dg-root.dg-flip{background:#0d0d10}.dg-root.dg-flip.dg-nd{background:#fff}.dg-flip>.dg-pg{filter:invert(.93) hue-rotate(180deg)}.dg-flip .dg-pr,.dg-flip .dg-ph,.dg-flip .dg-on{filter:invert(1) hue-rotate(180deg)}',
'.dg-t1{background:#f2f2f5}.dg-t1 .dg-h1{font-size:34px;letter-spacing:-1px}',
'.dg-t2{background:#12161f;color:#e8ecf5}.dg-t3{background:linear-gradient(170deg,#241b3a,#3b2a4f 45%,#6a3b4a);color:#fff}',
'.dg-t4{background:#f6f4ef;color:#1d1b17}.dg-t5{background:#161a26;color:#fff}.dg-t6{background:#eceaf0}.dg-t7{background:#f7f8f6}',
'.dg-t8{background:#1d1a14;color:#f3ecdc}.dg-t9{background:#f3eee4;color:#1d1b17}.dg-t10{background:#eef1f5}',
'.dg-t11{background:linear-gradient(180deg,#ffe3c4,#f7efe6 60%)}.dg-t12{background:linear-gradient(180deg,#bcdcff,#e8f2ff 60%)}',
'.dg-t13{background:linear-gradient(160deg,#241b3a,#4a2f58 55%,#7a4256);color:#fff}',
'.dg-t14{background:radial-gradient(1000px 520px at 85% -10%,#1f2a52,#0d1020 65%);color:#fff}',
'.dg-t15{background:linear-gradient(180deg,#d9e6f7,#f3f1ec 55%)}.dg-t16{background:#fafafb}',
'.dg-t17{background:#f3f0ea}.dg-t18{background:#eef0f6}.dg-t19{background:#f2efe9}.dg-t20{background:linear-gradient(170deg,#2a2236,#4b3a52 55%,#7b5560);color:#fff}',
'.dg-big{font-size:44px;font-weight:700;letter-spacing:-1.4px;line-height:1.05}',
'.dg-hero{border-radius:28px;padding:calc(var(--p)*.8);display:flex;flex-direction:column;gap:12px}',
'.dg-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:20px}.dg-split{display:grid;gap:20px}',
'.dg-card{background:#fff;color:#1c1c1e;border-radius:24px;padding:20px;display:flex;flex-direction:column;gap:12px}',
'.dg-tab{display:block;border:0;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:600;background:rgba(255,255,255,.22);color:#fff;white-space:nowrap;min-height:40px;line-height:22px}.dg-tab.dg-a{background:#fff;color:#1d1b17}',
'.dg-tabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.dg-tabs::-webkit-scrollbar{display:none}',
'.dg-fl{display:flex;gap:10px}.dg-fl>*{flex:1 1 0;min-width:0}',
'.dg-plan{display:grid;gap:8px;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(92px,1fr)}',
'.dg-pb{border:0;border-radius:14px;background:#232b3b;color:#e8ecf5;text-align:left;padding:12px;font-size:14px;font-weight:600;display:flex;flex-direction:column;justify-content:space-between;min-height:92px}',
'.dg-pb.dg-on{box-shadow:inset 0 0 0 2px #f5b83d}.dg-pb.dg-sel{background:#3a4660;outline:2px solid #fff}.dg-pb .dg-sm{font-weight:400;color:#aeb7cc;font-size:12.5px}',
'.dg-stack{display:flex;flex-direction:column;gap:10px}',
'.dg-ed{font-family:Fraunces,Georgia,"Times New Roman",serif}',
'.dg-edrow{display:flex;flex-direction:row;justify-content:space-between;align-items:baseline;gap:12px;border-top:1px solid #cfc7b4;padding:13px 0;font-size:20px;break-inside:avoid}.dg-edrow .dg-edv{font-family:Inter,system-ui,sans-serif;font-size:14px;color:#6b6558}',
'.dg-floor{display:grid;gap:8px;grid-template-columns:repeat(var(--fc),minmax(0,1fr));background:#c7ced9;padding:8px;border-radius:14px}',
'.dg-fr{background:#fff;border-radius:10px;padding:14px;min-height:104px;display:flex;flex-direction:column;justify-content:space-between;font-size:14px;font-weight:700}.dg-fr.dg-on{background:#fff6dc}.dg-fr .dg-sm{font-weight:400;color:#6b6762;display:block;margin-top:2px}',
'.dg-roof{height:34px;background:#9ba5b6;clip-path:polygon(4% 100%,50% 0,96% 100%)}',
'.dg-cell{background:#fff;border-radius:18px;padding:14px 10px;text-align:center;display:flex;flex-direction:column;gap:6px;align-items:center}.dg-cell .dg-dot{width:10px;height:10px;border-radius:50%;background:#d5d5da}.dg-cell.dg-on{background:#fff5da}.dg-cell.dg-on .dg-dot{background:#f0a93e}',
'.dg-pr{position:relative;border-radius:22px;overflow:hidden;min-height:150px;display:flex;flex-direction:row;align-items:flex-end;padding:16px;color:#fff}',
'.dg-pr .dg-sh{position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.62))}',
'.dg-pr .dg-in{position:relative}.dg-pr .dg-prn{font-size:18px;font-weight:700;display:block}.dg-pr .dg-prs{font-size:13px;opacity:.9}',
'.dg-pr .dg-tmp{position:absolute;left:14px;top:12px;background:rgba(255,255,255,.92);color:#1c1c1e;border-radius:99px;padding:4px 10px;font-size:13px;font-weight:700;z-index:1}',
'.dg-musik{height:4px;background:rgba(255,255,255,.2);border-radius:2px;overflow:hidden}.dg-musik .dg-bi{display:block;height:100%;width:42%;background:#fff}',
'.dg-fc{display:flex;justify-content:space-between;text-align:center;gap:6px}.dg-fc>*{flex:1;font-size:13px}',
'.dg-cc .dg-rtt,.dg-cc .dg-rts{color:inherit!important;opacity:.75}.dg-rt.dg-cc.dg-on{box-shadow:0 0 0 3px #ffc94d}',
'.dg-wt{display:block;border:0;border-radius:14px;padding:12px 14px;font-size:14px;font-weight:600;background:#3d362a;color:#f3ecdc;text-align:left;white-space:nowrap;min-height:40px;line-height:22px}.dg-wt.dg-a{background:#e0a23a;color:#27221a}',
'.dg-rs{position:relative}.dg-rst{position:absolute;left:var(--p);right:var(--p);top:var(--p);z-index:2}',
'.dg-tx{display:block}.dg-in-l{display:inline}.dg-op7{opacity:.7}.dg-mt{margin-top:auto}.dg-wmc{width:max-content}',
'@container dg (max-width:519px){' + XS + '}',
'@container dg (min-width:520px) and (max-width:799px){' + NAR + '}',
'@supports not (container-type:inline-size){@media (max-width:519px){' + XS + '}@media (min-width:520px) and (max-width:799px){' + NAR + '}}'
].join('\n');

/* ---------- component helpers ---------- */
const isX = v => typeof v === 'string' && v.charAt(0) === '=';
const cls = s => (s || '').split(' ').filter(Boolean).map(x => 'dg-' + x).join(' ');
function N(c, cfg, kids) { const o = { component: c, config: cfg || {}, slots: {} }; const k = (kids || []).filter(Boolean); if (k.length) o.slots.default = k; return o; }
function D(c, kids, style, extra) { return N('div', Object.assign({ class: cls(c) }, style ? { style } : {}, extra || {}), kids); }
function T(text, c, style, extra) { return N('Label', Object.assign({ text: text === undefined || text === null ? '' : String(text), class: cls('tx ' + (c || '')) }, style ? { style } : {}, extra || {})); }
/* class value: static classes plus dg-on / dg-<sn> while the expressions on / sel are true */
function klass(c, lk, on, sel, sn) {
  const st = cls((lk ? 'lk ' : '') + (c || '')) + (on === true ? ' dg-on' : '');
  const dyn = [];
  if (isX(on)) dyn.push('((' + on.slice(1) + ')?" dg-on":"")');
  if (isX(sel)) dyn.push('((' + sel.slice(1) + ')?" dg-' + (sn || 'sel') + '":"")');
  return dyn.length ? '=' + JSON.stringify(st) + '+' + dyn.join('+') : st;
}
/* div, or oh-link when there is an action; o: { on, sel, sn } switch classes */
function box(c, act, kids, style, extra, o) {
  o = o || {}; const l = !!(act && act.action);
  return N(l ? 'oh-link' : 'div', Object.assign({ class: klass(c, l, o.on, o.sel, o.sn) }, l ? act : {}, style ? { style } : {}, extra || {}), kids);
}
const A = (c, act, kids, style, extra, o) => box(c, act, kids, style, extra, o);
/* joins texts; parts that are expressions ("=...") turn the result into one expression */
function J() { const p = Array.prototype.slice.call(arguments).filter(v => v !== undefined && v !== null && v !== ''); if (!p.some(isX)) return p.join(''); return '=' + p.map(v => (isX(v) ? '(' + v.slice(1) + ')' : JSON.stringify(String(v)))).join('+'); }
/* part shown only while on is true (on may be an expression) */
function W(on, part) { if (!on) return ''; if (!isX(on)) return part; const q = isX(part) ? '(' + part.slice(1) + ')' : JSON.stringify(String(part)); return '=(' + on.slice(1) + ')?' + q + ':""'; }
/* conditional value: on is boolean or an expression ("=...") */
const pick = (on, a, b) => (isX(on) ? '=(' + on.slice(1) + ')?"' + a + '":"' + b + '"' : (on ? a : b));
const vis = on => (isX(on) ? { visible: on } : (on === false ? { visible: false } : {}));
const cap = (t, st) => T(t, 'cap', st);

/* ---------- building blocks of the designs ---------- */
const ccStyle = r => (r.color ? { background: r.color.bg, color: r.color.ink } : null);
function rt(r, x, extraStyle) {
  return box('rt' + (r.color ? ' cc' : ''), r.act, [T(r.t, 'rtt'), D('', [T(r.n, 'rtn'), T(r.s, 'rts')])], Object.assign({}, ccStyle(r) || {}, extraStyle || {}), null, { on: r.on });
}
const rts = (l, x) => l.map(r => rt(r, x));
function pills(l, glass, c) { const k = l.filter(Boolean).map(p => (p.act ? A('pill' + (glass ? ' glass' : ''), p.act, [T(p.t, 'in-l')]) : T(p.t, 'pill' + (glass ? ' glass' : '')))); return k.length ? D('pills ' + (c || ''), k) : null; }
function secTile(x) { if (!x.sec) return null; return box('sec', x.sec.act, [D('ic ic-shield'), D('', [T(x.sec.t, 'secb'), T(x.sec.s, 'secs')])]); }
function sbtn(s, c, st) { return box('sbtn ' + (c || ''), s.act, [T(s.l, 'in-l')], st); }
function sceneRow(x, l, dark) {
  const sc = x.sc(l); if (!sc.length) return null;
  return D('pills', sc.map((s, i) => box('pill', s.act, [T(s.l, 'in-l')], { background: i ? (dark ? 'rgba(255,255,255,.14)' : '#fff') : (dark ? '#fff' : '#1c1c1e'), color: i ? (dark ? '#fff' : '#1c1c1e') : (dark ? '#1c1c1e' : '#fff'), padding: '12px 18px', fontSize: '15px' })));
}
function floors(x) {
  const out = [];
  x.floors.forEach((f, i) => { out.push(cap(f[0])); out.push(D('grid', rts(f[1], x).concat(i === x.floors.length - 1 ? [secTile(x)].concat(x.extras) : []))); });
  return out;
}
function hero(bg, col, time, g, line, extra) {
  return D('hero', [cap(time, { opacity: '.8' }), T(g, 'h1 big'), T(line, '', { fontSize: '17px', lineHeight: '1.35', maxWidth: '36em' })].concat(extra || []), { background: bg, color: col });
}
const greet = (x, g) => x.gr(g);
function bar(w, bg, fill) { return D('bar', [D('bi', [], Object.assign({ width: w }, fill ? { background: fill } : {}))], bg ? { background: bg } : null); }
function photo(r, extra, st) {
  const s = Object.assign({ '--h': r.h }, r.img ? { background: 'linear-gradient(135deg,rgba(0,0,0,.05),rgba(0,0,0,.15)),url(' + r.img + ') center/cover' } : {}, st || {});
  return box('pr ph' + (r.img ? ' img' : ''), r.act, [r.t ? T(r.t, 'tmp') : null, D('sh'), D('in', [T(r.n, 'prn'), T(r.s, 'prs')].concat(extra || []))], s);
}
const prs = (l, x) => l.map(r => photo(r));

/* ---------- the 20 designs (same order and content as the gallery pictures) ---------- */
const TPL = {};
TPL.ruhe = x => D('pg t1', [
  D('row hrow', [D('', [cap(x.date), T(x.title, 'h1')]), pills(x.pl(['alarm', 'out', 'win']))].filter(Boolean)),
  x.sc(['Guten Abend', 'Kino', 'Gute Nacht', 'Alles aus']).length ? D('grid c4 xs2', x.sc(['Guten Abend', 'Kino', 'Gute Nacht', 'Alles aus']).map((s, i) => sbtn(s, i ? '' : 'dark'))) : null
].concat(floors(x)));

TPL.grundriss = x => {
  const plan = D('plan', x.rooms.map((r, i) => box('pb', x.selAct(i, r), [T(x.short(r.n), 'in-l'), T(J(r.t, W(r.on, J(' · ', r.s))), 'sm')], null, null, { on: r.on, sel: x.selDyn(i) })));
  const panels = x.rooms.map((r, i) => D('card', [cap('Ausgewählt'), T(r.n, 'h2', { fontSize: '28px' }), r.t ? D('row', [T('Temperatur', 'in-l'), T(r.t, 'b in-l')]) : null, r.hum ? D('row', [T('Luft', 'in-l'), T(r.hum, 'b in-l')]) : null,
    (r.lights || []).length ? cap('Licht') : null].concat((r.lights || []).map(l => box('stack', l.act, [D('row', [T(l.n, 'in-l'), T(l.v, 'b in-l')]), bar(l.w, '#2c3548', '#f5b83d')], { gap: '6px' }))).concat([
    r.open ? A('pill', r.open, [T('Alle Geräte ›', 'in-l')], { background: 'rgba(255,255,255,.12)', color: '#e8ecf5', alignSelf: 'flex-start', marginTop: '4px' }) : null]),
    { background: '#1b2230', color: '#e8ecf5' }, vis(x.selVis(i))));
  return D('pg t2', [D('row', [T('Grundriss', 'h1', { fontSize: '28px' }), pills(x.pl(['lights', 'win']), true)].filter(Boolean)),
    D('two stk', [plan, D('', panels)], { gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr)' })]);
};

TPL.szenen = x => D('pg t3 dk', [cap(J(x.tm('17:42'), ' · ', x.day), { color: '#fff' }), T(greet(x, 'Guten Abend'), 'h1 big'),
  T(x.line('Drinnen 22 Grad, draussen 3. Alles ist abgeschlossen.'), '', { fontSize: '18px', opacity: '.9', maxWidth: '34em' }),
  x.sc4().length ? D('grid xs1 nar2', x.sc4().map((s, i) => box('hero', s.act, [T(s.l, 'b', { fontSize: '22px' }), T(s.d || '', '', { fontSize: '14px', opacity: '.85' })], { background: i ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.94)', color: i ? '#fff' : '#241b3a', minHeight: '150px', justifyContent: 'space-between' }))) : D('grid xs2 nar3', rts(x.rooms, x).concat([secTile(x)]).concat(x.extras)),
  pills(x.pl(['lights', 'alarm', 'media', 'battery']), true)]);

function roomBlock(x, r, i, withTabs) {
  const head = D('ph', [withTabs ? D('', [], { height: '40px' }) : (r.back ? D('tabs', [A('tab a', r.back, [T('‹ Zurück', 'in-l')])]) : null),
    D('row', [T(r.n, 'h1 big'), D('', [T(J(r.t, r.hum ? ' · ' : '', r.hum), '', { fontWeight: '500' }), T(r.s, '', { fontSize: '14px', opacity: '.85' })], { textAlign: 'right' })], { alignItems: 'flex-end' })],
    Object.assign({ '--h': r.h, padding: 'var(--p)', display: 'flex', flexDirection: 'column', gap: '22px', justifyContent: 'space-between', minHeight: '230px' }, r.img ? { background: 'linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.45)),url(' + r.img + ') center/cover' } : {}));
  const cards = [];
  if ((r.lights || []).length) cards.push(D('card', [cap('Licht')].concat(r.lights.map(l => box('stack', l.act, [D('row', [T(l.n, 'b in-l'), T(l.v, 'in-l')]), bar(l.w)], { gap: '8px' })))));
  if (r.t || r.set) cards.push(D('card', [cap('Klima'), T(r.t || '–', 'big'), r.soll ? T(r.soll, '', { color: '#85806f' }) : null,
    r.set ? D('fl mt', [A('sbtn ctr', r.minus, [T('−', 'in-l')], { border: '1.5px solid #d8d2c2' }), A('sbtn ctr', r.plus, [T('+', 'in-l')], { border: '1.5px solid #d8d2c2' })]) : null,
    (r.presets || []).length ? D('pills', r.presets.map(p => A('pill', p.act, [T(p.l, 'in-l')], { background: 'transparent', border: '1.5px solid #d8d2c2' }))) : null]));
  (r.media || []).forEach(m => cards.push(box('card', m.act, [cap('Medien'), T(m.n, 'b', { fontSize: '22px' }), T(m.s, '', { color: '#cfc9b8' }), m.vol ? D('row mt', [T('Lautstärke', 'in-l'), T(m.volTxt, 'b in-l')]) : null, m.vol ? bar(m.vol, '#3c382f') : null], { background: '#1d1b17', color: '#fff' })));
  if ((r.sensors || []).length) cards.push(D('card', [cap('Sensoren')].concat(r.sensors.map(s => D('row', [T(s.n, 'in-l'), T(s.v, 'b in-l')], s.warn ? { color: pick(s.warn, '#c2410c', 'inherit') } : null)))));
  (r.extra || []).forEach(n => cards.push(n));
  return D('', [head, D('grid c3 xs1 nar2', cards, { padding: 'var(--p)', gap: '16px' })], null, vis(i === undefined ? true : x.selVis(i)));
}
TPL.raumseite = x => D('pg t4', [D('rs', [D('tabs rst', x.rooms.map((y, k) => box('tab', x.selAct(k, y), [T(y.n, 'in-l')], null, null, { sel: x.selDyn(k), sn: 'a' })))].concat(x.rooms.map((r, i) => roomBlock(x, r, i, true))))], { padding: '0', gap: '0' });

TPL.medien = x => {
  const p = x.player;
  return D('pg t5 dk', [D('two stk', [
    box('hero', p.act, [cap('Läuft jetzt', { color: '#fff' }), D('', [T(p.title, 'h2', { fontSize: '30px' }), T(p.sub, '', { opacity: '.8', margin: '4px 0 14px' }), D('musik', [D('bi', [], p.pos ? { width: p.pos } : null)]), D('row', [T(p.a || '', 'in-l'), T(p.b || '', 'in-l')], { fontSize: '12px', opacity: '.7', marginTop: '6px' })])], { background: 'linear-gradient(160deg,#3a4a7a,#232b4a)', minHeight: '300px', justifyContent: 'space-between' }),
    D('stack', [cap(x.mediaCap)].concat(x.mediaRows.map(m => box('sbtn glass row', m.act, [T(m.n, 'in-l'), T(m.s, 'in-l', { fontWeight: '400', opacity: '.7', fontSize: '13px' })]))).concat([
      x.mediaDevs.length ? D('fl wr', x.mediaDevs.map(m => box('sbtn glass', m.act, [D('', [T(m.n, 'tx'), T(m.s, 'op7', { fontSize: '12px' })])]))) : null,
      x.volume ? D('row', [T('Lautstärke', 'in-l'), T(x.volume.t, 'b in-l')]) : null,
      x.volume ? bar(x.volume.w, 'rgba(255,255,255,.18)', '#fff') : null]))
  ], { gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' })]);
};

TPL.bento = x => {
  const k = (s, bg, col, inner, act) => box('hero', act, inner, { gridColumn: 'span ' + s, background: bg, color: col, borderRadius: '26px', padding: '20px', minHeight: '140px', justifyContent: 'space-between' });
  const c = [];
  if (x.weather) c.push(k(2, 'linear-gradient(160deg,#4a7bff,#2a3fbf)', '#fff', [cap('Wetter', { color: '#fff' }), T(x.weather.t, 'big'), T(x.weather.s, 'in-l')]));
  if (x.lightsRooms) c.push(k(1, '#fff', '#1c1c1e', [cap('Licht'), T(x.lightsRooms, 'b', { fontSize: '22px' }), T('Licht an', '', { color: '#6b6762' })]));
  if (x.secShort) c.push(k(1, '#fff', '#1c1c1e', [cap('Sicherheit'), T(x.secShort.t, 'b', { fontSize: '22px' }), T(x.secShort.s, '', { color: '#6b6762' })], x.sec && x.sec.act));
  if (x.inside) c.push(k(1, '#ffd9b8', '#3a2410', [cap('Innen'), T(x.inside, 'big', { fontSize: '34px' }), T('Mittel aller Räume', 'in-l')]));
  const s0 = x.sc(['Abend starten'])[0];
  if (s0) c.push(k(2, 'linear-gradient(135deg,#ff7a9c,#b46bff)', '#fff', [cap('Szene', { color: '#fff' }), T(s0.l, 'b', { fontSize: '26px' }), T(s0.d || '', 'in-l')], s0.act));
  (x.bentoMore || []).forEach(b => c.push(k(1, '#fff', '#1c1c1e', [cap(b.c), T(b.t, 'b', { fontSize: '22px' }), T(b.s, '', { color: '#6b6762' })], b.act)));
  return D('pg t6', [cap(J(x.date, ' · ', x.tm('17:42'))), D('grid xs2 nar3', c.concat(x.extras), { gap: '14px' })]);
};

TPL.zentrale = x => D('pg t7', [
  D('', [D('', [], { width: '14px', height: '14px', borderRadius: '50%', background: x.okColor, flex: 'none' }), T(x.okTitle, 'h1 zh', { fontSize: '36px', letterSpacing: '-.8px' })], { display: 'flex', gap: '14px', alignItems: 'center' }),
  T(x.okLine, '', { fontSize: '17px', color: '#5b5b55' }),
  x.alerts.length ? D('grid c2 xs1', x.alerts.map(a => D('card', [T(a.t, 'b', { fontSize: '20px' }), T(a.s, '', { color: '#6b6762' }), a.btn ? box('sbtn dark wmc', a.act, [T(a.btn, 'in-l')]) : null], { boxShadow: 'inset 0 0 0 2px #e8870e' }, vis(a.vis)))) : null,
  cap('Bereiche'), D('grid c5 xs2 nar3', x.areas.map(a => box('rt', a.act, [T(a.t, 'b', { fontSize: '17px' }), T(a.s, 'rts')], { minHeight: '96px' })).concat(x.extras))]);

TPL.wandtablet = x => {
  const sideBtn = (r, i) => box('wt', x.selAct(i, r), [T(x.short(r.n), 'in-l')], null, null, { sel: x.selDyn(i), sn: 'a' });
  const side = [];
  x.floors.forEach(f => { side.push(cap(f[0])); f[1].forEach(r => side.push(sideBtn(r, x.rooms.indexOf(r)))); });
  const bx = (a, kids) => D('hero', [cap(a)].concat(kids), { background: '#27221a', borderRadius: '22px', padding: '18px', gap: '6px', minHeight: '120px', justifyContent: 'space-between' });
  const right = x.rooms.map((r, i) => D('stack', [D('row', [T(r.n, 'h1 big'), T(x.tm('17:42'), 'b', { fontSize: '26px' })]),
    D('grid c3 xs1', [bx('Licht', (r.lights || []).slice(0, 2).map(l => box('', l.act, [T(J(l.n, ' ', l.v), 'b', { fontSize: '17px', overflowWrap: 'anywhere' })])).concat((r.lights || []).length ? [] : [T('–', 'b', { fontSize: '22px' })])),
      bx('Temperatur', [T(r.t || '–', 'big')]),
      bx((r.media && r.media[0]) ? r.media[0].c || 'Medien' : 'Status', (r.media && r.media[0]) ? [T(r.media[0].v, 'b', { fontSize: '22px' }), T(r.media[0].s, 'op7')] : [T(r.s || '–', 'b', { fontSize: '22px' })])]),
    x.sc(['Alle Lichter an', 'Kino', 'Gute Nacht']).length ? D('fl wr', x.sc(['Alle Lichter an', 'Kino', 'Gute Nacht']).map((s, k) => sbtn(s, '', { background: k ? '#3d362a' : '#e0a23a', color: k ? '#f3ecdc' : '#27221a' })).concat(x.alarmBtn ? [box('sbtn', x.alarmBtn.act, [T(x.alarmBtn.t, 'in-l')], { background: '#3a1f1f', color: '#ffb3a8' })] : [])) : null,
    r.open ? A('pill', r.open, [T('Alle Geräte ›', 'in-l')], { background: '#3d362a', color: '#f3ecdc', alignSelf: 'flex-start' }) : null
  ], { gap: '14px' }, vis(x.selVis(i))));
  return D('pg t8', [D('split stk', [D('stack side', side), D('', right)], { gridTemplateColumns: '200px minmax(0,1fr)', gap: '22px' })]);
};

TPL.editorial = x => D('pg t9', [cap(x.date), T(x.inside || '–', 'ed edbig', { fontSize: '112px', lineHeight: '.95', letterSpacing: '-3px', fontWeight: '500' }),
  T(x.line('Drinnen angenehm warm. Draussen 3 Grad, Schnee ab Mitternacht.'), 'ed edl', { fontSize: '30px', maxWidth: '22em', lineHeight: '1.2' }),
  T(x.statusLine, '', { fontSize: '14px', color: '#6b6558' }),
  cap('Räume', { marginTop: '8px' }), D('edcols', x.rooms.map(r => box('edrow', r.act, [T(r.n, 'ed in-l', { fontSize: '20px', color: '#1d1b17' }), T(J(r.t, r.t && r.s ? ' · ' : '', r.s), 'edv in-l')])), { columns: '2', columnGap: '44px' })]);

TPL.hausschnitt = x => {
  const fl = x.floors.slice().reverse();
  const L = [D('roof')];
  fl.forEach((f, i) => { L.push(cap(f[0])); L.push(D('floor ' + (i === 0 ? 'fc1' : 'fc2'), f[1].map(r => box('fr', r.act, [T(r.n, 'in-l'), T(J(r.t, r.t && r.s ? ' · ' : '', r.s), 'sm')], null, null, { on: r.on })), { '--fc': String(i === 0 ? Math.min(3, f[1].length) : Math.min(4, f[1].length)) })); });
  const off = x.sc(['Alles aus']).filter(s => /aus/i.test(s.l))[0];
  return D('pg t10', [D('split stk', [D('stack', L, { gap: '8px' }), D('card', [T('Das ganze Haus', 'h2'), x.inside ? D('row', [T('Innen', 'in-l'), T(x.inside, 'b in-l')]) : null, x.lightsCount ? D('row', [T('Licht', 'in-l'), T(x.lightsCount, 'b in-l')]) : null, x.winCount ? D('row', [T('Fenster', 'in-l'), T(x.winCount, 'b in-l')]) : null, off ? sbtn(off, 'dark', { marginTop: 'auto' }) : null].concat(x.extras))], { gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)', gap: '28px' })]);
};

TPL.morgen = x => D('pg t11', [hero('linear-gradient(130deg,#ffe0bd,#ffb98a)', '#3a2410', J(x.tm('07:15'), ' · ', x.date), greet(x, 'Guten Morgen'), x.line('Draussen 1 Grad, Schnee. Heute noch 4 Grad.'), [pills(x.pl(['alarm', 'win', 'lights1']))]), sceneRow(x, ['Morgen', 'Ich gehe', 'Kino', 'Alles aus'])].concat(floors(x)));
TPL.tag = x => D('pg t12', [hero('rgba(255,255,255,.7)', '#1c2b3e', J(x.tm('13:20'), ' · ', x.day), greet(x, 'Guten Tag'), x.line('Draussen 4 Grad, es bleibt trocken. Drinnen ist alles ruhig.'), [pills(x.pl(['alarmClosed', 'inout']))]), sceneRow(x, ['Alle Lichter aus', 'Ich gehe', 'Kino'])].concat(floors(x)));
TPL.abend = x => D('pg t13 dk', [hero('transparent', '#fff', J(x.tm('17:42'), ' · ', x.date), greet(x, 'Guten Abend'), x.line('3° draussen · 21,9° drinnen · Alles geschlossen'), null), sceneRow(x, ['Abend', 'Kino', 'Gute Nacht', 'Alles aus'], 1)].concat(floors(x)));
TPL.nacht = x => D('pg t14 dk', [hero('transparent', '#fff', J(x.tm('23:10'), ' · ', x.day), greet(x, 'Gute Nacht'), x.line('Alles aus und abgeschlossen. Der Alarm ist noch nicht eingeschaltet.'), x.alarmBtn ? [box('sbtn wmc', x.alarmBtn.act, [T(x.alarmBtn.t, 'in-l')], { background: 'linear-gradient(160deg,#ffd98a,#f0a93e)', color: '#2b1d05', fontWeight: '700' })] : []),
  pills(x.pl(['lightsAll', 'door', 'win']), true),
  D('grid c4 xs2', x.rooms.map(r => box('rt' + (r.color ? ' cc' : ''), r.act, [T(r.n, 'rtn'), T(J(r.t, r.t ? ' · ' : '', r.night || r.s || ''), 'rts')], Object.assign({ minHeight: '88px' }, ccStyle(r) || {}), null, { on: r.on })).concat(x.extras))]);
TPL.handymorgen = TPL.morgen;
TPL.handynacht = TPL.nacht;

TPL.wetter = x => D('pg t15', [D('split stk', [
  D('hero', [cap(J(x.tm('17:42'), ' · ', x.day)), T(greet(x, 'Guten Abend'), 'h1 big'), T(x.statusLine3, 'in-l'), sceneRow(x, ['Abend', 'Kino', 'Gute Nacht'])], { background: 'linear-gradient(130deg,#ffe0bd,#f3b98f)', color: '#3a2410' }),
  x.weather ? D('hero', [cap(x.weather.place), D('row', [T(x.weather.t, 'big'), T(x.weather.side || '', '', { textAlign: 'right', whiteSpace: 'pre-line' })]), x.weather.s ? T(x.weather.s, '', { fontSize: '14px' }) : null, x.weather.fc ? D('fc', x.weather.fc.map(f => D('', [T(f[0], 'tx'), T(f[1], 'b', { fontSize: '16px', marginTop: '2px' })]))) : null], { background: '#fff' }) : null
], { gridTemplateColumns: 'minmax(0,3fr) minmax(0,2fr)', gap: '18px' })].concat(floors(x)));

TPL.minimal = x => D('pg t16 min', [cap(J(x.date, ' · ', x.tm('17:42'))), T(greet(x, 'Guten Abend'), 'h1 big mbig', { fontSize: '60px', maxWidth: '14em' }),
  T(x.line('Drinnen 21,9 Grad, draussen 3. Alles geschlossen. Drei Lichter sind an.'), 'mtx', { fontSize: '22px', maxWidth: '26em', color: '#5b5b55' }), sceneRow(x, ['Abend', 'Kino', 'Gute Nacht', 'Alles aus']),
  D('grid c7 xs2 nar4', x.rooms.map(r => box('cell', r.act, [D('dot'), T(r.t, 'b', { fontSize: '22px' }), T(x.short(r.n), '', { fontSize: '13px' })], null, null, { on: r.on })).concat(x.extras), { marginTop: 'auto', gap: '10px' })]);

TPL.zweispaltig = x => D('pg t17', [D('split stk zw', [
  D('hero dk', [cap(J(x.tm('17:42'), ' · ', x.day), { color: '#fff' }), T(greet(x, 'Guten Abend'), 'h1 big'), T(x.line('Drinnen 21,9°, draussen 3°. Alles geschlossen, Alarm aus.'), 'in-l')].concat(x.sc(['Abend', 'Kino', 'Gute Nacht', 'Ich gehe']).map(s => box('sbtn glass row', s.act, [T(s.l, 'in-l'), T('›', 'in-l')]))), { background: 'linear-gradient(170deg,#2b2350,#4d3470 55%,#8a4a6a)', color: '#fff', borderRadius: '0', padding: 'var(--p)', gap: '16px' }),
  D('', [D('grid c2 xs1', rts(x.rooms, x).concat([secTile(x)]).concat(x.extras))], { padding: 'var(--p)' })
], { gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.5fr)', gap: '0' })], { padding: '0' });

TPL.aktiv = x => D('pg t18', [D('row', [D('', [cap(J(x.tm('17:42'), ' · ', x.day)), T(greet(x, 'Guten Abend'), 'h1 big h40', { fontSize: '40px' })])]), pills(x.pl(['alarm', 'out', 'inside'])),
  cap('Jetzt aktiv'), D('grid xs1 nar2', x.active.map(a => box('card', a.act, [cap(a.c), T(a.t, 'b', { fontSize: '22px' }), T(a.s, 'in-l')], a.bg ? { background: a.bg } : null))),
  cap('Räume'), D('grid xs2 nar3', x.rooms.map(r => box('card', r.act, [T(r.n, 'b'), T(J(r.t, r.t && r.s ? ' · ' : '', r.s), '', { color: '#6b6762', fontSize: '13px' })], { padding: '14px 16px', gap: '4px' })).concat(x.extras)), sceneRow(x, ['Abend', 'Kino', 'Gute Nacht'])]);

TPL.foto = x => D('pg t19', [D('row', [D('', [cap(J(x.date, ' · ', x.tm('17:42'))), T(greet(x, 'Guten Abend'), 'h1 big h40', { fontSize: '40px' })])]), pills(x.pl(['alarm', 'out'])),
  (x.sc(['Abend starten'])[0] ? sbtn(x.sc(['Abend starten'])[0], 'dark wmc') : null),
  D('grid xs2 nar3', prs(x.rooms, x).concat([secTile(x)]).concat(x.extras))]);

TPL.fotogross = x => {
  const r = x.rooms[0];
  return D('pg t20 dk', [D('row', [D('', [cap(J(x.tm('17:42'), ' · ', x.day), { color: '#fff' }), T(greet(x, 'Guten Abend'), 'h1 big h40', { fontSize: '40px' })])]), pills(x.pl(['alarm', 'closed', 'out']), true),
    D('split stk', [photo(Object.assign({}, r, { act: null, t: J(r.t, r.hum ? ' · ' : '', r.hum) }), [(r.act ? [{ l: 'Raum öffnen ›', act: r.act }] : []).concat(x.sc(['Licht aus', 'Kino', 'Musik'])).length ? D('pills', (r.act ? [{ l: 'Raum öffnen ›', act: r.act }] : []).concat(x.sc(['Licht aus', 'Kino', 'Musik'])).map(s => box('pill', s.act, [T(s.l, 'in-l')], { color: '#1c1c1e' }))) : null], { minHeight: '340px' }),
      D('grid c2', prs(x.rooms.slice(1), x).concat(x.extras), { alignContent: 'start' })], { gridTemplateColumns: 'minmax(0,5fr) minmax(0,3fr)', gap: '14px' })]);
};

const TCLS = { ruhe: 't1', grundriss: 't2 dk', szenen: 't3 dk', raumseite: 't4', medien: 't5 dk', bento: 't6', zentrale: 't7', wandtablet: 't8 dk', editorial: 't9', hausschnitt: 't10', morgen: 't11', tag: 't12', abend: 't13 dk', nacht: 't14 dk', wetter: 't15', minimal: 't16', zweispaltig: 't17', aktiv: 't18', foto: 't19', fotogross: 't20 dk', handymorgen: 't11', handynacht: 't14 dk' };
const NATIVE_DARK = { grundriss: 1, szenen: 1, medien: 1, wandtablet: 1, abend: 1, nacht: 1, handynacht: 1, fotogross: 1 };
const FLIP = 'invert(.93) hue-rotate(180deg)';
/* mode: layout = colours of the design, hell / dunkel = forced, auto = follows the dark mode of openHAB */
function root(id, mode, inner) {
  const nd = !!NATIVE_DARK[id];
  let c = 'dg-root';
  if (mode === 'hell' && nd) c += ' dg-flip dg-nd';
  else if (mode === 'dunkel' && !nd) c += ' dg-flip';
  if (mode === 'auto') c = nd ? '=theme.dark?"dg-root":"dg-root dg-flip dg-nd"' : '=theme.dark?"dg-root dg-flip":"dg-root"';
  return N('div', { class: c }, [inner]);
}
function finish(inner, model) {
  if (model.pageBg) inner.config.style = Object.assign({}, inner.config.style || {}, { background: model.pageBg.bg, color: model.pageBg.ink });
  (model.wide || []).forEach(w => inner.slots.default.push(w));
  return inner;
}
function build(id, model, mode) {
  const fn = TPL[id] || TPL.ruhe;
  return root(id, mode || 'layout', finish(fn(model), model));
}
function roomPage(id, model, r, mode) {
  const inner = D('pg ' + (TCLS[id] || 't4'), [roomBlock(model, r, undefined, false)], { padding: '0', gap: '0' });
  return root(id, mode || 'layout', finish(inner, Object.assign({}, model, { wide: [] })));
}
/* wraps a design tree into an openHAB layout page */
const PAGE_CSS = '.dg-zw{min-height:100vh}.oh-block,.block{margin:0!important;padding:0!important}.oh-block>.row,.oh-grid-row{margin:0!important}.oh-grid-col,.oh-col{padding:0!important;margin:0!important}.dg-root>.dg-pg{min-height:100vh}\n';
function page(uid, label, tree, extraCfg) {
  return { uid, component: 'oh-layout-page', config: Object.assign({ label, stylesheet: PAGE_CSS + CSS }, extraCfg || {}), tags: ['dashboardgenerator'], props: { parameters: [], parameterGroups: [] },
    slots: { default: [{ component: 'oh-block', config: {}, slots: { default: [{ component: 'oh-grid-row', config: {}, slots: { default: [{ component: 'oh-grid-col', config: { width: '100' }, slots: { default: [tree] } }] } }] } }] } };
}

/* ---------- preview: renders the same tree ---------- */
const kebab = k => (k.indexOf('--') === 0 ? k : k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], MN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
function shim() {
  return () => { const d = new Date(), z = n => ('0' + n).slice(-2);
    return { hour: () => d.getHours(), minute: () => d.getMinutes(), day: () => d.getDay(), month: () => d.getMonth(), date: () => d.getDate(),
      format: f => f.replace(/dddd|MMMM|YYYY|MM|DD|HH|mm|D|M/g, t => ({ dddd: WD[d.getDay()], MMMM: MN[d.getMonth()], YYYY: d.getFullYear(), MM: z(d.getMonth() + 1), DD: z(d.getDate()), HH: z(d.getHours()), mm: z(d.getMinutes()), D: d.getDate(), M: d.getMonth() + 1 }[t])) }; };
}
function evaluator(ctx) {
  const cache = {};
  return v => {
    if (!isX(v)) return v;
    try {
      const f = cache[v] || (cache[v] = new Function('items', 'vars', 'dayjs', 'theme', 'return (' + v.slice(1) + ');'));
      return f(ctx.items, ctx.vars, ctx.dayjs, ctx.theme);
    } catch (e) { return ''; }
  };
}
function html(node, ev) {
  if (!node) return '';
  const c = node.config || {};
  if (c.visible !== undefined && !ev(c.visible)) return '';
  const kids = ((node.slots || {}).default || []).map(n => html(n, ev)).join('');
  const st = c.style ? Object.keys(c.style).map(k => kebab(k) + ':' + ev(c.style[k])).join(';') : '';
  const cv = ev(c.class), cl = (Array.isArray(cv) ? cv : [cv || '']).join(' ');
  switch (node.component) {
    case 'div': return '<div class="' + esc(cl) + '" style="' + esc(st) + '">' + kids + '</div>';
    case 'Label': return '<div class="' + esc(cl) + '" style="' + esc(st) + '">' + esc(ev(c.text)) + '</div>';
    case 'oh-link': {
      const act = {};
      ['action', 'actionVariable', 'actionVariableValue', 'actionPage', 'actionItem', 'actionCommand'].forEach(k => { if (c[k] !== undefined) act[k] = ev(c[k]); });
      return '<a class="link ' + esc(cl) + '" style="' + esc(st) + '" data-act="' + esc(JSON.stringify(act)) + '">' + (c.text ? esc(ev(c.text)) : '') + kids + '</a>';
    }
  }
  if ((node.component || '').indexOf('widget:') === 0) return '<div style="border:2px dashed currentColor;border-radius:18px;padding:14px;opacity:.7">Widget ' + esc(node.component.slice(7)) + '</div>';
  return kids;
}
const PREVIEW_BASE = '.dgpv{font-size:15px;text-align:left}.dgpv .dg-root>.dg-pg{min-height:640px}.dgpv .dg-zw{min-height:640px}';
return { tile: r => rt(r, {}), CSS, PREVIEW_BASE, build, roomPage, page, html, evaluator, shim, isX, pick, J, W, NATIVE_DARK, TCLS, TPL };
})();

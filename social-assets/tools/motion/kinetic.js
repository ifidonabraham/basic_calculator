// Kinetic-type engine: dark HUD look, Anton headlines, red accents, word-synced reveals.
// Needs window.LINES, window.WORDS, window.TOTAL (from narrate.py) and window.VIDEO =
// {project, handle, scenes:[{step, ghost, ig:'tr'|'ml', wipe, glow, els:[...]}, ...]} (one scene per line).
(function () {
  const V = window.VIDEO, LINES = window.LINES, WORDS = window.WORDS, TOTAL = window.TOTAL;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const eo = x => 1 - Math.pow(1 - clamp(x), 3);
  const back = x => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2) };
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e };
  const lineWords = li => WORDS.filter(w => w[3] == li);
  const wt = (li, w) => { const ws = lineWords(li); if (w == null) return LINES[li][0]; if (w < 0) return LINES[li][3] + w; return (ws[Math.min(w, ws.length - 1)] || [0, LINES[li][0]])[1] };
  const END = LINES[LINES.length - 1][3] + 0.7;
  const SFX = []; window.SFX = SFX;
  const body = document.body;
  // background
  const nz = h('canvas'); nz.id = 'noise'; nz.width = 540; nz.height = 960; body.append(nz);
  { const c = nz.getContext('2d'), d = c.createImageData(540, 960); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255 } c.putImageData(d, 0, 0); nz.style.width = '1080px'; nz.style.height = '1920px' }
  body.append(Object.assign(h('div'), { id: 'grid' }), Object.assign(h('div'), { id: 'glow' }));
  const ghost = Object.assign(h('div'), { id: 'ghost' }); body.append(ghost);
  // HUD
  const hud = (txt, css, id) => { const e = h('div', 'hud', txt); e.style.cssText = css; if (id) e.id = id; body.append(e); return e };
  hud(V.project, 'left:60px;top:58px');
  const rec = hud('<span id=rec></span>REC <span id=tc>00:00:00</span>', 'right:60px;top:58px');
  const step = hud('', 'left:60px;bottom:140px', 'hstep');
  const cnt = hud('', 'right:60px;bottom:140px');
  body.append(Object.assign(h('div'), { id: 'hline' }), Object.assign(h('div'), { id: 'hprog' }));
  [['left:24px;top:24px', 'border-left-width:3px;border-top-width:3px'], ['right:24px;top:24px', 'border-right-width:3px;border-top-width:3px'],
   ['left:24px;bottom:96px', 'border-left-width:3px;border-bottom-width:3px'], ['right:24px;bottom:96px', 'border-right-width:3px;border-bottom-width:3px']]
    .forEach(([p, b]) => { const e = h('div', 'br'); e.style.cssText = p + ';' + b; body.append(e) });
  const ig = h('div', '', `<div class=ic></div><div class=hd>${V.handle}</div>`); ig.id = 'ig'; body.append(ig);
  // scenes
  const S = V.scenes.map((sc, li) => {
    const root = h('div', 'scene'); body.append(root); const els = [];
    const build = (spec, parent) => {
      let e, anim = null; const at = wt(li, spec.w), hide = spec.hide != null ? wt(li, spec.hide) : 1e9;
      switch (spec.t) {
        case 'label': e = h('div', 'label', spec.text); break;
        case 'head': {
          e = h('div', 'head'); e.style.fontSize = (spec.size || 200) + 'px';
          const parts = spec.words.map(([txt, col, w, chk]) => {
            const s = h('span', 'wd' + (col == 'r' ? ' r' : ''), txt.replace(/\[(.+?)\]/g, '<span class=rc>$1</span>'));
            const wrap = h('span'); wrap.style.display = 'inline-flex'; wrap.style.alignItems = 'center'; wrap.append(s);
            let ck = null; if (chk) { ck = h('span', 'chk', '<svg width=80 height=80 viewBox="0 0 80 80"><path d="M14 42 L32 60 L66 20" stroke="#ef2b2b" stroke-width=11 fill=none stroke-linecap=square /></svg>'); wrap.append(ck) }
            e.append(wrap); const t0 = wt(li, w); SFX.push([t0, col == 'r' ? 'hit' : 'pop']); return { s, t0, r: col == 'r', ck };
          });
          anim = t => parts.forEach(({ s, t0, r, ck }) => {
            const k = (t - t0) / .28; s.style.opacity = clamp(k * 3); s.style.transform = `translateY(${(1 - eo(k)) * 70}px) scale(${1 + (1 - eo(k)) * .12})`;
            s.style.filter = `blur(${(1 - eo(k)) * 8}px)`;
            if (r && t > t0 && t < t0 + .3) { const j = Math.sin(t * 140) * 8; s.style.textShadow = ''; s.style.transform += ` translateX(${j}px) skewX(${j}deg)` }
            if (ck) { const c = (t - t0 - .25) / .25; ck.style.opacity = clamp(c * 3); ck.style.transform = `scale(${back(c)})` }
          });
          break;
        }
        case 'under': e = h('div', 'under'); if (spec.width) e.style.width = spec.width + 'px'; anim = t => { e.style.transform = `scaleX(${eo((t - at) / .4)})` }; break;
        case 'box': e = h('div', 'box', spec.text); anim = t => { e.style.clipPath = `inset(0 ${100 - eo((t - at) / .35) * 100}% 0 0)` }; break;
        case 'outline': e = h('div', 'outline', spec.text); anim = t => { const k = (t - at) / .6; e.style.clipPath = `inset(${100 - eo(k) * 100}% 0 0 0)`; e.style.transform = `translateY(${(1 - eo(k)) * 60}px)` }; break;
        case 'code': {
          e = h('div', 'code', `<div class=bar><i></i><i></i><i></i><span>${spec.file || 'main.js'}</span></div>`); const pre = h('pre'); e.append(pre);
          const lines = spec.lines.map((l, i) => { const d = h('span', 'ln', `<span class=no>${i + 1}</span>` + l); pre.append(d); return d });
          const plain = lines.map(d => d.textContent.length); const cps = spec.cps || 24;
          anim = t => { let s0 = at + .3; let curSet = false; lines.forEach((d, i) => { const k = clamp((t - s0) / (plain[i] / cps)); d.style.clipPath = `inset(-6px ${100 - k * 100}% -6px 0)`; s0 += plain[i] / cps + .12 });
            const hl = spec.hl; if (hl) lines.forEach((d, i) => { const on = hl.some(([ln, w]) => ln == i && t > wt(li, w)); d.style.background = on ? '#ef2b2b22' : 'none'; d.style.boxShadow = on ? 'inset 6px 0 #ef2b2b' : 'none' }) };
          break;
        }
        case 'squares': {
          e = h('div', 'squares'); const n = spec.n || 14; const bs = [...Array(n)].map(() => { const b = h('b'); e.append(b); return b });
          const t1 = wt(li, spec.to); anim = t => { const k = clamp((t - at) / (t1 - at)); const on = Math.floor(k * (spec.fill || n)); bs.forEach((b, i) => b.className = i < on ? 'on' : '') }; break;
        }
        case 'chips': { e = h('div', 'chips'); const cs = spec.items.map(([txt, w]) => { const c = h('div', 'chip', txt); e.append(c); const t0 = wt(li, w); SFX.push([t0, 'pop']); return { c, t0 } });
          anim = t => cs.forEach(({ c, t0 }) => { const k = (t - t0) / .3; c.style.opacity = clamp(k * 3); c.style.transform = `scale(${0.6 + 0.4 * back(k)})` }); break; }
        case 'comp': { e = h('div', 'comp'); const bs = spec.items.map((txt, i) => { const b = h('b', '', txt); e.append(b); return b });
          anim = t => bs.forEach((b, i) => { const k = (t - at - i * .12) / .35; b.style.opacity = clamp(k * 2); b.style.transform = `translateY(${(1 - eo(k)) * -120}px) rotate(${(1 - eo(k)) * (i % 2 ? 8 : -8)}deg)` }); break; }
        case 'flow': { e = h('div', 'flow'); const ns = []; spec.items.forEach(([txt, r, w], i) => { if (i) { const a = h('div', 'ar', '→'); e.append(a); ns.push({ n: a, t0: wt(li, w) }) } const n = h('div', 'st8' + (r ? ' r' : ''), txt); e.append(n); ns.push({ n, t0: wt(li, w) }) });
          anim = t => ns.forEach(({ n, t0 }) => { const k = (t - t0) / .3; n.style.opacity = clamp(k * 2); n.style.transform = `translateX(${(1 - eo(k)) * -40}px)` }); break; }
        case 'browser': {
          e = h('div', 'browser', `<div class=tb><i></i><i></i><i></i><div class=url>${spec.url || ''}</div></div>`); const pg = h('div', 'pg'); e.append(pg);
          const nodes = spec.nodes.map(([txt, cls, w]) => { const d = h('span', 'node'); d.textContent = txt; pg.append(d); return { d, cls, t0: w == null ? 0 : wt(li, w) } });
          anim = t => { nodes.forEach(({ d, cls, t0 }) => { d.className = 'node' + (cls && t > t0 ? ' ' + cls : '') }); if (spec.change) { const [i, w, txt] = spec.change; if (t > wt(li, w)) { nodes[i].d.textContent = txt; nodes[i].d.className = 'node chg' } else nodes[i].d.textContent = spec.nodes[i][0] } };
          break;
        }
        case 'row': { e = h('div'); e.style.cssText = 'display:flex;align-items:center;gap:40px'; spec.els.forEach(x => build(x, e)); break; }
        case 'col': { e = h('div'); e.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;gap:16px'; spec.els.forEach(x => build(x, e)); break; }
      }
      if (spec.css) e.style.cssText += ';' + spec.css;
      parent.append(e);
      els.push({ e, at, hide, anim, ty: spec.t });
    };
    sc.els.forEach(x => build(x, root));
    return { root, els, li, sc };
  });
  // auto-fit headlines to width
  document.querySelectorAll('.head').forEach(e => { let fs = parseFloat(e.style.fontSize); while (e.scrollWidth > 960 && fs > 60) { fs -= 6; e.style.fontSize = fs + 'px' } });
  // rows (outline number + text): shrink everything inside until the row fits the frame
  document.querySelectorAll('.scene > div').forEach(r => { let n = 0; while (r.getBoundingClientRect().width > 960 && n++ < 40) r.querySelectorAll('.head,.outline').forEach(x => { const fs = parseFloat(getComputedStyle(x).fontSize); x.style.fontSize = (fs * .95) + 'px' }) });
  // transitions
  const wipe = h('div'); wipe.id = 'wipe'; body.append(wipe);
  const bands = [...Array(5)].map((_, i) => { const d = h('div'); d.style.top = (i * 20) + '%'; d.style.background = i % 2 ? '#f2f2f2' : '#e01e1e'; wipe.append(d); return d });
  const WIPES = V.scenes.map((s, i) => s.wipe ? LINES[i][0] - .05 : null).filter(x => x != null); WIPES.push(END);
  WIPES.forEach(x => SFX.push([x - .35, 'whoosh']));
  const flash = h('div'); flash.id = 'flash'; body.append(flash);
  const end = h('div', '', V.end); end.id = 'end'; body.append(end);
  const igPos = { tr: 'right:60px;top:190px;left:auto;align-items:flex-end', ml: 'left:60px;top:300px;right:auto;align-items:flex-start', br: 'right:60px;top:1330px;left:auto;align-items:flex-end' };
  window.render = t => {
    let cur = 0; LINES.forEach((l, i) => { if (t >= l[0] - .05) cur = i });
    const sc = S[cur]; const t0 = LINES[cur][0] - .05;
    S.forEach((s, i) => { s.root.style.opacity = i == cur && t < END ? 1 : 0; s.root.style.visibility = i == cur ? 'visible' : 'hidden' });
    const k = (t - t0) / .3; sc.root.style.transform = `scale(${1.05 - .05 * eo(k) + .02 * clamp((t - t0) / 6)})`; sc.root.style.filter = `blur(${(1 - eo(k)) * 6}px)`;
    sc.els.forEach(({ e, at, hide, anim, ty }) => { const vis = t >= at - .001 && t < hide; if (!['row', 'col'].includes(ty)) { e.style.opacity = vis ? (anim && ty == 'head' ? 1 : clamp((t - at) / .2)) : 0 } else e.style.opacity = 1; if (anim) anim(t) });
    ghost.textContent = sc.sc.ghost || ''; ghost.style.transform = `translateX(${-((t - t0) * 30)}px)`;
    document.getElementById('glow').style.opacity = sc.sc.glow ? 1 : .35;
    document.getElementById('tc').textContent = '00:' + String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    document.getElementById('rec').style.opacity = (t % 1) < .5 ? 1 : .2;
    step.textContent = sc.sc.step || ''; cnt.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(S.length).padStart(2, '0');
    document.getElementById('hprog').style.width = (clamp(t / END) * 960) + 'px';
    ig.style.cssText = igPos[sc.sc.ig || 'tr']; ig.style.opacity = t < END ? 1 : 0;
    // stair wipe
    let wk = -1; WIPES.forEach(x => { if (t > x - .4 && t < x + .4) wk = (t - (x - .4)) / .8 });
    bands.forEach((b, i) => { if (wk < 0) { b.style.width = '0'; return } const d = i * .06; const inn = eo((wk - d) / .45), out = eo((wk - .5 - d) / .45);
      b.style.width = (inn * 100) + '%'; b.style.right = '0'; b.style.clipPath = `inset(0 0 0 ${out * 100}%)` });
    let f = 0; LINES.forEach((l, i) => { const x = t - (l[0] - .05); if (i && x >= 0 && x < .12 && !V.scenes[i].wipe) f = .12 * (1 - x / .12) }); flash.style.opacity = f;
    end.style.opacity = t > END ? 1 : 0; if (window.endAnim) window.endAnim(t - END, end);
  };
  window.render(0);
})();

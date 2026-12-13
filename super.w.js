/* ---- simulations for the superstring module ---- */
Object.assign(WIDGETS, {
crit(slot, ctx = NOGOAL) {
  const g = frame(slot, W.crW, W.crH, sl('cd', W.crD, 2, 30, 1, 4));
  const upd = () => {
    const D = +g.q('#cd').value, a1 = D - 26, a2 = D + D / 2 - 15;
    g.q('#cdv').textContent = D;
    g.out.innerHTML = `<span class="k">${W.crBos}: D − 26 = <b>${a1}</b></span><span class="k">${W.crSup}: D + D/2 − 15 = <b>${fx(a2, 1)}</b></span>${a2 === 0 ? `<span class="k"><b>${W.crOk}</b></span>` : a1 === 0 ? `<span class="k">${W.crBosOk}</span>` : ''}`;
    if (a2 === 0) ctx.goal('d10');
  };
  g.q('#cd').oninput = upd; upd();
  const stopL = loop(() => {
    const { c, w, h } = g, D = +g.q('#cd').value;
    c.fillStyle = FIELD; c.fillRect(0, 0, w, h);
    const rows = [[W.crBos, D, 26, '#21b6cc'], [W.crSup, D * 1.5, 15, '#e8b64c']];
    const sc = (w - 160) / 46, x0 = 140;
    c.font = '600 13px system-ui'; c.textBaseline = 'middle';
    rows.forEach(([lab, plus, minus, col], i) => {
      const y = h * (0.3 + i * 0.38);
      c.fillStyle = '#c8cdd8'; c.fillText(lab, 12, y);
      c.fillStyle = col; c.fillRect(x0, y - 22, plus * sc, 16);
      c.fillStyle = '#e06a6a'; c.fillRect(x0, y + 4, minus * sc, 16);
      c.fillStyle = '#9aa0ad'; c.font = '12px system-ui';
      c.fillText(W.crMatter + ' ' + fx(plus, 1), x0 + plus * sc + 6, y - 14);
      c.fillText(W.crGhost + ' −' + minus, x0 + minus * sc + 6, y + 12);
      const ok = Math.abs(plus - minus) < 1e-9;
      c.fillStyle = ok ? '#7dff9a' : '#ff8a8a'; c.font = '700 13px system-ui';
      c.fillText(ok ? '0 ✓' : (plus - minus > 0 ? '+' : '') + fx(plus - minus, 1), w - 52, y);
      c.font = '600 13px system-ui';
    });
  });
  return () => { stopL(); g.ro.disconnect(); };
},

duality(slot, ctx = NOGOAL) {
  const N = { M: [50, 12], IIA: [18, 40], IIB: [18, 82], HO: [82, 82], HE: [82, 40], I: [50, 96] };
  const L = [['M', 'IIA', W.duMc], ['M', 'HE', W.duMi], ['IIA', 'IIB', 'T'], ['HE', 'HO', 'T'], ['HO', 'I', 'S'], ['IIB', 'IIB', 'S']];
  const name = { M: W.duM, IIA: 'IIA', IIB: 'IIB', HO: W.duHO, HE: W.duHE, I: W.duI };
  const seen = new Set();
  slot.innerHTML = `<div class="wid"><div class="wh">${W.duW}<span>${W.duH}</span></div>
    <div class="duo"><svg viewBox="0 0 100 108" preserveAspectRatio="none">${L.filter(l => l[0] !== l[1]).map(([a, b, t]) => `<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" data-l="${a}-${b}"/>`).join('')}</svg>
    ${L.filter(l => l[0] !== l[1]).map(([a, b, t]) => `<span class="dlab" style="left:calc(10% + ${(N[a][0] + N[b][0]) * 0.4}%);top:calc(16px + (100% - 32px) * ${((N[a][1] + N[b][1]) / 2) / 108})">${t}</span>`).join('')}
    ${Object.keys(N).map(k => `<button class="dnode${k === 'M' ? ' m' : ''}" data-n="${k}" style="left:calc(10% + ${N[k][0] * 0.8}%);top:calc(16px + (100% - 32px) * ${N[k][1] / 108})">${name[k]}</button>`).join('')}</div>
    <div class="out" id="duo"><span class="k">${W.duStart}</span></div></div>`;
  slot.querySelectorAll('.dnode').forEach(b => b.onclick = () => {
    const k = b.dataset.n; seen.add(k); SFX.click();
    slot.querySelectorAll('.dnode').forEach(x => x.classList.toggle('on', x === b));
    slot.querySelectorAll('line').forEach(l => l.classList.toggle('on', l.dataset.l.split('-').includes(k)));
    b.classList.add('seen');
    slot.querySelector('#duo').innerHTML = `<span class="k"><b>${name[k]}</b> — ${W['du_' + k]}</span><span class="k">${W.duSeen.replace('{n}', seen.size)}</span>`;
    if (seen.size === 6) ctx.goal('web');
  });
  return () => {};
}
});

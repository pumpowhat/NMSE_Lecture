/* Các khối tương tác. Mỗi lab là một hàm LABS.ten(box, src): box = phần tử chứa, src = nội dung thô trong file .md */
const LABS = {};
const lesc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const linl = s => lesc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(“])\*(?=[^\s*])([^*|]*?[^\s*.])\*(?=[\s.,;:)”?!]|$)/g, '$1<i>$2</i>');
const $q = (r, s) => r.querySelector(s), $a = (r, s) => [...r.querySelectorAll(s)];
const lines = src => src.split('\n').filter(l => l.trim());
const parts = l => l.split('|').map(x => x.trim());
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = (x, d = 1) => Number(x).toLocaleString('vi-VN', {maximumFractionDigits: d});
const slider = (id, label, min, max, val, step = 1) => `<div class="sl"><label for="${id}">${label}</label><input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step}"><b id="${id}v"></b></div>`;

function zoomSlide(L, i) {
  const d = document.createElement('div'); d.className = 'lbx'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Xem slide');
  d.innerHTML = '<img alt=""><div><button class="lb" data-p>◀ Trước</button><span></span><button class="lb" data-n>Sau ▶</button><a target="_blank" rel="noopener">Mở file gốc</a><button class="lb" data-x>Đóng (Esc)</button></div>';
  const show = () => { const b = L[i], m = $q(b, 'img'); $q(d, 'img').src = m.src; $q(d, 'img').alt = m.alt; $q(d, 'span').textContent = `Slide ${b.dataset.n} (${i + 1}/${L.length})`; $q(d, 'a').href = encodeURI(b.dataset.pdf); $q(d, '[data-p]').disabled = !i; $q(d, '[data-n]').disabled = i === L.length - 1; };
  const go = k => { if (L[i + k]) { i += k; show(); } };
  const close = () => { d.remove(); removeEventListener('keydown', key, true); removeEventListener('hashchange', close); L[i].focus({preventScroll: true}); L[i].scrollIntoView({block: 'nearest'}); };
  const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); else return; e.preventDefault(); e.stopPropagation(); };
  d.onclick = e => { if (e.target === d || e.target.closest('[data-x]')) close(); else if (e.target.closest('[data-p]')) go(-1); else if (e.target.closest('[data-n]')) go(1); };
  addEventListener('keydown', key, true); addEventListener('hashchange', close); show(); document.body.append(d); $q(d, '[data-x]').focus();
}
function mountLabs(root) {
  $a(root, '.lab').forEach(n => { const f = LABS[n.dataset.lab]; if (f) f($q(n, '.lab-b'), n.dataset.src || ''); });
  $a(root, '.tabs').forEach(t => {
    const b = $a(t, ':scope > .tb-bar > .tb-b'), p = $a(t, ':scope > .tb-p');
    b.forEach((x, i) => x.onclick = () => { b.forEach((y, k) => y.classList.toggle('on', k === i)); p.forEach((y, k) => y.classList.toggle('on', k === i)); });
  });
  /* học theo từng slide */
  const sj = $q(root, '[data-sljump]'); if (sj) sj.onclick = () => $q(root, '.sl-h').scrollIntoView({behavior: 'smooth'});
  const hd = $q(root, '[data-slhide]'); if (hd) hd.onclick = () => { const on = root.classList.toggle('slhide'); $a(root, '.sl-b').forEach(b => b.classList.remove('show')); hd.textContent = on ? 'Hiện lại lời giảng' : 'Ẩn lời giảng để tự giảng lại'; };
  root.classList.remove('slhide');
  $a(root, '.sl-b').forEach(b => b.addEventListener('click', () => { if (root.classList.contains('slhide')) b.classList.add('show'); }));
  const si = $a(root, '.sl-i'); si.forEach((b, i) => b.onclick = () => zoomSlide(si, i));
  /* sơ đồ tuần tự: thêm nút xem từng bước */
  $a(root, 'figure.seq').forEach(f => {
    const rows = $a(f, '.sq-body > .sq-row, .sq-body > .sq-note'); let k = rows.length;
    const bar = document.createElement('div'); bar.className = 'sqctl';
    bar.innerHTML = '<button class="lb pri">▶ Xem từng bước</button><button class="lb" disabled>◀ Lùi</button><button class="lb">Hiện tất cả</button><span class="muted"></span>';
    f.append(bar);
    const [nx, pv, al] = $a(bar, 'button'), tx = $q(bar, 'span');
    const show = () => { rows.forEach((r, i) => { r.classList.toggle('off', i >= k); r.classList.toggle('cur', i === k - 1 && k < rows.length + 1 && nx.dataset.run); }); tx.textContent = nx.dataset.run ? `Bước ${k}/${rows.length}` : ''; pv.disabled = !nx.dataset.run || k <= 1; nx.textContent = !nx.dataset.run ? '▶ Xem từng bước' : k >= rows.length ? '↺ Từ đầu' : 'Bước tiếp ▶'; };
    nx.onclick = () => { if (!nx.dataset.run || k >= rows.length) { nx.dataset.run = 1; k = 1; } else k++; show(); };
    pv.onclick = () => { k = Math.max(1, k - 1); show(); };
    al.onclick = () => { delete nx.dataset.run; k = rows.length; show(); };
  });
}

/* ================= SƠ ĐỒ =================
   size W H
   n id x y w h kiểu | Nhãn (\n xuống dòng) | mô tả khi bấm       kiểu: box sec top round oval db actor dot end diamond class group
   e a>b [dash] [bend=30] [via=x,y;x,y] [at=x,y chỗ đặt nhãn] [tri|dia|none] [m1=1] [m2=*] | nhãn
   s id id a>b | lời giải thích bước                                                                         */
function parseGraph(src) {
  const g = {w: 720, h: 340, nodes: [], edges: [], steps: [], opt: {}};
  for (const l of lines(src)) {
    const [head, ...rest] = parts(l), t = head.split(/\s+/);
    if (t[0] === 'size') { g.w = +t[1]; g.h = +t[2]; }
    else if (t[0] === 'n') g.nodes.push({id: t[1], x: +t[2], y: +t[3], w: +t[4], h: +t[5], k: t[6] || 'box', label: rest[0] || '', desc: rest[1] || ''});
    else if (t[0] === 'e') { const [a, b] = t[1].split('>'); const o = {a, b, label: rest[0] || ''}; t.slice(2).forEach(x => { const [k, v] = x.split('='); o[k] = v === undefined ? true : v; }); g.edges.push(o); }
    else if (t[0] === 's') g.steps.push({ids: t.slice(1), text: rest.join(' | ')});
    else g.opt[t[0]] = t[1] || true;
  }
  g.by = Object.fromEntries(g.nodes.map(n => [n.id, n]));
  return g;
}
function drawGraph(g) {
  const c = n => [n.x + n.w / 2, n.y + n.h / 2];
  const clip = (n, tx, ty) => { const [cx, cy] = c(n), dx = tx - cx, dy = ty - cy; if (!dx && !dy) return [cx, cy];
    if (n.k === 'oval' || n.k === 'dot' || n.k === 'end') { const s = 1 / Math.sqrt((dx / (n.w / 2)) ** 2 + (dy / (n.h / 2)) ** 2); return [cx + dx * s, cy + dy * s]; }
    if (n.k === 'diamond') { const s = 1 / (Math.abs(dx) / (n.w / 2) + Math.abs(dy) / (n.h / 2)); return [cx + dx * s, cy + dy * s]; }
    const s = Math.min(dx ? n.w / 2 / Math.abs(dx) : 1e9, dy ? n.h / 2 / Math.abs(dy) : 1e9); return [cx + dx * s, cy + dy * s]; };
  const edge = (e, i) => {
    const A = g.by[e.a], B = g.by[e.b]; if (!A || !B) { console.error('Sơ đồ: thiếu nút', e.a, e.b); return ''; }
    let p, d, mid, q, ang;
    if (e.via) { const W = e.via.split(';').map(s => s.split(',').map(Number)), z = W[W.length - 1]; p = clip(A, ...W[0]); q = clip(B, ...z); d = 'M' + [p, ...W, q].join(' L');
      const k = W.length >> 1, u = W[k - 1] || p; mid = [(u[0] + W[k][0]) / 2, (u[1] + W[k][1]) / 2]; ang = Math.atan2(q[1] - z[1], q[0] - z[0]); }
    else if (A === B) { const x = A.x + A.w, y = A.y + A.h / 2; d = `M${x},${y - 9} C${x + 42},${y - 26} ${x + 42},${y + 26} ${x},${y + 9}`; mid = [x + 36, y + 4]; p = [x, y - 9]; q = [x, y + 9]; ang = Math.atan2(-10, -36); }
    else {
      const [ax, ay] = c(A), [bx, by] = c(B), L = Math.hypot(bx - ax, by - ay) || 1, bd = +(e.bend || 0);
      const cx = (ax + bx) / 2 - (by - ay) / L * bd * 2, cy = (ay + by) / 2 + (bx - ax) / L * bd * 2;
      p = clip(A, cx, cy); q = clip(B, cx, cy);
      if (!bd) { d = `M${p} L${q}`; mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; ang = Math.atan2(q[1] - p[1], q[0] - p[0]); }
      else { d = `M${p} Q${cx},${cy} ${q}`; mid = [p[0] / 4 + cx / 2 + q[0] / 4, p[1] / 4 + cy / 2 + q[1] / 4]; ang = Math.atan2(q[1] - cy, q[0] - cx); }
    }
    const at = (o, r, a) => [o[0] + r * Math.cos(a), o[1] + r * Math.sin(a)].map(v => v.toFixed(1)).join(',');
    let hd = '';
    if (e.tri) hd = `<polygon class="hd open" points="${at(q, 0, 0)} ${at(q, -15, ang + .45)} ${at(q, -15, ang - .45)}"/>`;
    else if (e.dia) hd = `<polygon class="hd open" points="${at(q, 0, 0)} ${at(q, -10, ang + .5)} ${at(q, -18, ang)} ${at(q, -10, ang - .5)}"/>`;
    else if (!e.none) hd = `<polygon class="hd" points="${at(q, 0, 0)} ${at(q, -10, ang + .42)} ${at(q, -10, ang - .42)}"/>`;
    const m = (t, o, s) => t ? `<text x="${o[0] + s * 16 * Math.cos(ang) - (Math.abs(Math.cos(ang)) > .5 ? 10 : 18) * Math.sin(ang)}" y="${o[1] + s * 16 * Math.sin(ang) + (Math.abs(Math.cos(ang)) > .5 ? -5 : 4)}" text-anchor="middle">${lesc(t)}</text>` : '';
    const ls = e.label.split('\\n'), at0 = e.at && e.at.split(',').map(Number);
    const lab = e.label ? `<text text-anchor="middle">${ls.map((t, k) => `<tspan x="${at0 ? at0[0] : mid[0]}" y="${at0 ? at0[1] + k * 14 : mid[1] - (A !== B && Math.abs(Math.cos(ang)) > .5 ? 6 : -4) + (k - (ls.length - 1) / (Math.abs(Math.cos(ang)) > .5 ? 1 : 2)) * 14}">${lesc(t)}</tspan>`).join('')}</text>` : '';
    return `<g class="ge${e.dash ? ' dash' : ''}" data-e="${e.a}>${e.b}" data-i="${i}"><path class="ln" d="${d}"/>${hd}${lab}${m(e.m1, p, 1)}${m(e.m2, q, -1.3)}</g>`;
  };
  const node = n => {
    const {x, y, w, h, k} = n, cx = x + w / 2, cy = y + h / 2; let sh, tx = '';
    const ls = n.label.split('\\n');
    const text = (yy, anchor = 'middle', xx = cx, bold = true) => `<text text-anchor="${anchor}" ${bold ? 'font-weight="600"' : ''}>${ls.map((t, i) => `<tspan x="${xx}" y="${yy + (i - (ls.length - 1) / 2) * 16 + 4.5}">${lesc(t)}</tspan>`).join('')}</text>`;
    if (k === 'oval') { sh = `<ellipse class="sh" cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${h / 2}"/>`; tx = text(cy); }
    else if (k === 'dot') sh = `<circle class="sh" cx="${cx}" cy="${cy}" r="${w / 2}"/>`;
    else if (k === 'end') sh = `<circle class="sh" cx="${cx}" cy="${cy}" r="${w / 2}"/><circle cx="${cx}" cy="${cy}" r="${w / 2 - 5}" fill="var(--ink)"/>`;
    else if (k === 'diamond') { sh = `<polygon class="sh" points="${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}"/>`; tx = text(cy); }
    else if (k === 'db') { sh = `<path class="sh" d="M${x},${y + 9} a${w / 2},9 0 0 1 ${w},0 v${h - 18} a${w / 2},9 0 0 1 ${-w},0 z"/><path d="M${x},${y + 9} a${w / 2},9 0 0 0 ${w},0" fill="none" stroke="var(--border)" stroke-width="1.6"/>`; tx = text(cy + 6); }
    else if (k === 'actor') { sh = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/><g class="sh" style="fill:none"><circle cx="${cx}" cy="${y + 10}" r="8"/><path d="M${cx},${y + 18} v20 M${cx - 14},${y + 25} h28 M${cx},${y + 38} l-11,16 M${cx},${y + 38} l11,16"/></g>`; tx = text(y + 60 + ls.length * 8); }
    else if (k === 'class') { sh = `<rect class="sh" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`; let yy = y + 17, first = true;
      ls.forEach(t => { if (t === '--') { tx += `<path d="M${x},${yy - 9} h${w}" stroke="var(--border)" stroke-width="1.2"/>`; yy += 6; first = false; } else { tx += `<text x="${first ? cx : x + 7}" y="${yy}" text-anchor="${first ? 'middle' : 'start'}" ${first ? 'font-weight="700"' : ''}>${lesc(t)}</text>`; yy += 15; } }); }
    else if (k === 'group') { sh = `<rect class="sh" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`; tx = `<text x="${x + 12}" y="${y + 18}">${lesc(n.label)}</text>`; }
    else { sh = `<rect class="sh" x="${x}" y="${y}" width="${w}" height="${h}" rx="${k === 'round' ? Math.min(h / 2, 18) : 6}"/>`; tx = text(cy); }
    return `<g class="gn ${k}" data-id="${n.id}" ${k === 'group' ? '' : `tabindex="0" role="button" aria-label="${lesc(n.label.replace(/\\n/g, ' '))}"`}>${sh}${tx}</g>`;
  };
  const gr = g.nodes.filter(n => n.k === 'group'), nn = g.nodes.filter(n => n.k !== 'group');
  return `<div class="gscroll"><svg viewBox="0 0 ${g.w} ${g.h}" style="max-width:${g.w}px;margin:0 auto">${gr.map(node).join('')}${g.edges.map(edge).join('')}${nn.map(node).join('')}</svg></div>`;
}
function hiGraph(box, ids) {
  const svg = $q(box, 'svg'); svg.classList.toggle('dimmed', !!ids && ids.length > 0);
  $a(svg, '.gn').forEach(n => n.classList.toggle('on', !!ids && ids.includes(n.dataset.id)));
  $a(svg, '.ge').forEach(n => n.classList.toggle('on', !!ids && ids.includes(n.dataset.e)));
}
const onNode = (box, fn) => $a(box, '.gn:not(.group)').forEach(n => { n.onclick = () => fn(n.dataset.id); n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(n.dataset.id); } }; });

LABS.graph = (box, src) => {
  const g = parseGraph(src), S = g.steps; let k = -1;
  box.innerHTML = drawGraph(g) + (S.length ? `<div class="lrow"><button class="lb pri" data-x="n">▶ Chạy từng bước</button><button class="lb" data-x="p">◀ Lùi</button><button class="lb" data-x="r">Bỏ tô sáng</button><span class="muted" data-x="c"></span></div>` : '') + `<div class="linfo" aria-live="polite">${g.opt.trace ? 'Bấm vào một ô để lần vết: mọi thứ phụ thuộc vào nó sẽ sáng lên.' : 'Bấm vào từng thành phần trong sơ đồ để xem giải thích.'}</div>`;
  const info = $q(box, '.linfo'), x = n => $q(box, `[data-x=${n}]`);
  const show = () => { const s = S[k]; hiGraph(box, s ? s.ids : null); if (s) info.innerHTML = `<b>Bước ${k + 1}.</b> ${linl(s.text)}`; x('c').textContent = s ? `${k + 1}/${S.length}` : ''; x('n').textContent = k < 0 ? '▶ Chạy từng bước' : k >= S.length - 1 ? '↺ Từ đầu' : 'Bước tiếp ▶'; x('p').disabled = k <= 0; };
  if (S.length) { x('n').onclick = () => { k = k >= S.length - 1 ? 0 : k + 1; show(); }; x('p').onclick = () => { k--; show(); }; x('r').onclick = () => { k = -1; show(); info.textContent = 'Bấm vào từng thành phần trong sơ đồ để xem giải thích.'; }; show(); }
  onNode(box, id => {
    const n = g.by[id]; let ids = [id];
    if (g.opt.trace) { const seen = new Set([id]); const es = new Set(); const st = [id]; while (st.length) { const c = st.pop(); g.edges.filter(e => e.a === c).forEach(e => { es.add(e.a + '>' + e.b); if (!seen.has(e.b)) { seen.add(e.b); st.push(e.b); } }); } ids = [...seen, ...es]; }
    else g.edges.forEach(e => { if (e.a === id || e.b === id) ids.push(e.a + '>' + e.b, e.a, e.b); });
    hiGraph(box, ids);
    const cnt = ids.filter(i => !i.includes('>')).length - 1;
    info.innerHTML = `<b>${lesc(n.label.split('\\n').slice(0, n.k === 'class' ? 1 : 9).join(' ')) || 'Nút'}</b>${n.desc ? ': ' + linl(n.desc) : ''}${g.opt.trace ? `<br>Thay đổi ở đây ảnh hưởng tới <b>${cnt}</b> thành phần khác.` : ''}`;
  });
};

/* máy trạng thái: "start id" + cạnh có nhãn = sự kiện */
LABS.fsm = (box, src) => {
  const g = parseGraph(src), evs = [...new Set(g.edges.filter(e => e.label).map(e => e.label.replace(/\\n/g, ' ')))];
  let cur = g.opt.start, seen, seenE;
  box.innerHTML = drawGraph(g) + `<div class="lrow">${evs.map((e, i) => `<button class="lb" data-i="${i}">${lesc(e)}</button>`).join('')}<button class="lb pri" data-r>↺ Đặt lại</button></div><div class="linfo"></div><div class="lcols"><div><div class="muted">Độ phủ trạng thái</div><div class="meter"><i></i></div></div><div><div class="muted">Độ phủ chuyển tiếp</div><div class="meter"><i></i></div></div></div><div class="logbox"></div>`;
  const info = $q(box, '.linfo'), log = $q(box, '.logbox'), m = $a(box, '.meter i'), ml = $a(box, '.lcols .muted');
  const states = g.nodes.filter(n => !['dot', 'group'].includes(n.k)), E = g.edges.filter(e => e.label), nm = id => g.by[id].label.replace(/\\n/g, ' ') || 'Kết thúc';
  const paint = () => {
    $a(box, '.gn').forEach(n => n.classList.toggle('now', n.dataset.id === cur));
    $a(box, '.ge').forEach(n => n.classList.toggle('seen', seenE.has(+n.dataset.i)));
    m[0].style.width = 100 * seen.size / states.length + '%'; m[1].style.width = 100 * seenE.size / E.length + '%';
    ml[0].textContent = `Độ phủ trạng thái: ${seen.size}/${states.length}`; ml[1].textContent = `Độ phủ chuyển tiếp: ${seenE.size}/${E.length}`;
    $a(box, '[data-i].lb').forEach(b => b.classList.toggle('on', E.some(e => e.a === cur && e.label.replace(/\\n/g, ' ') === evs[+b.dataset.i])));
  };
  const reset = () => { cur = g.opt.start; seen = new Set([cur]); seenE = new Set(); log.textContent = '● ' + nm(cur); info.className = 'linfo'; info.innerHTML = `Đang ở trạng thái <b>${lesc(nm(cur))}</b>. ${linl(g.by[cur].desc)} Nút sự kiện được tô là sự kiện có tác dụng lúc này.`; paint(); };
  $a(box, '.lb[data-i]').forEach(b => b.onclick = () => {
    const ev = evs[+b.dataset.i], i = g.edges.findIndex(e => e.a === cur && e.label.replace(/\\n/g, ' ') === ev);
    if (i < 0) { info.className = 'linfo no'; info.innerHTML = `Ở trạng thái <b>${lesc(nm(cur))}</b> không có chuyển tiếp nào cho sự kiện “${lesc(ev)}”: sự kiện bị bỏ qua, trạng thái giữ nguyên.`; log.textContent += `\n  ${ev}  ✗ bỏ qua`; }
    else { cur = g.edges[i].b; seen.add(cur); seenE.add(i); info.className = 'linfo ok'; info.innerHTML = `“${lesc(ev)}” → <b>${lesc(nm(cur))}</b>. ${linl(g.by[cur].desc)}`; log.textContent += `\n  ${ev}  →  ${nm(cur)}`; }
    log.scrollTop = 1e6; paint();
  });
  $q(box, '[data-r]').onclick = reset; reset();
};

/* ================= PHÂN LOẠI =================  "A: Tên nhóm" và "- câu | A | giải thích" */
LABS.sort = (box, src) => {
  const B = [], I = [];
  lines(src).forEach(l => { if (l.startsWith('- ')) { const [t, k, e] = parts(l.slice(2)); I.push({t, k, e}); } else { const i = l.indexOf(':'); B.push([l.slice(0, i).trim(), l.slice(i + 1).trim()]); } });
  const start = () => {
    let ok = 0, n = 0; const items = shuffle(I);
    box.innerHTML = items.map((x, i) => `<div class="si" data-i="${i}"><span>${linl(x.t)}</span><div class="lrow">${B.map(b => `<button class="lb" data-k="${lesc(b[0])}">${lesc(b[1])}</button>`).join('')}</div></div>`).join('') + '<div class="lrow"><b class="sc"></b><button class="lb" data-r>↺ Làm lại</button></div>';
    const sc = () => $q(box, '.sc').textContent = `Đúng ${ok}/${items.length}` + (n === items.length ? (ok === n ? ' · Hoàn hảo!' : ' · Xem lại các ô vàng') : '');
    $a(box, '.si').forEach(d => { const x = items[+d.dataset.i]; $a(d, '.lb').forEach(b => b.onclick = () => { const r = b.dataset.k === x.k; n++; if (r) ok++; d.classList.add(r ? 'ok' : 'no'); $a(d, '.lb').forEach(y => { y.disabled = true; y.classList.toggle('on', y.dataset.k === x.k); }); const e = document.createElement('em'); e.innerHTML = `${r ? '✓' : '✗ Đáp án: <b>' + lesc(B.find(q => q[0] === x.k)[1]) + '</b>.'} ${linl(x.e || '')}`; d.append(e); sc(); }); });
    $q(box, '[data-r]').onclick = start; sc();
  };
  start();
};

/* ================= TÌNH HUỐNG =================  "? câu hỏi", "+ lựa chọn tốt | phản hồi", "- lựa chọn khác | phản hồi" */
LABS.choose = (box, src) => {
  const Q = []; lines(src).forEach(l => { const t = l.slice(2); if (l[0] === '?') Q.push({q: t, o: []}); else { const [a, f] = parts(t); Q.at(-1).o.push({a, f, ok: l[0] === '+'}); } });
  box.innerHTML = Q.map((q, i) => `<div class="cq" data-i="${i}"><p>${Q.length > 1 ? i + 1 + '. ' : ''}${linl(q.q)}</p>${q.o.map((o, k) => `<button class="mcq-o" data-k="${k}"><span>${linl(o.a)}</span></button>`).join('')}<div class="linfo" hidden></div></div>`).join('');
  $a(box, '.cq').forEach(d => { const q = Q[+d.dataset.i], f = $q(d, '.linfo'); $a(d, '.mcq-o').forEach((b, k) => b.onclick = () => { const o = q.o[k]; $a(d, '.mcq-o').forEach(x => x.classList.remove('ok', 'no')); b.classList.add(o.ok ? 'ok' : 'no'); f.hidden = false; f.className = 'linfo ' + (o.ok ? 'ok' : 'no'); f.innerHTML = linl(o.f); }); });
};

/* ================= THẺ LẬT =================  "mặt trước | mặt sau" */
LABS.cards = (box, src) => {
  let D = lines(src).map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }), i = 0, back = false; const all = D.length; let known = 0;
  const show = () => {
    if (!D.length) { box.innerHTML = `<p class="big">🎉 Thuộc cả ${all} thẻ</p><button class="lb">↺ Học lại</button>`; $q(box, 'button').onclick = () => LABS.cards(box, src); return; }
    i = (i + D.length) % D.length; const c = D[i];
    box.innerHTML = `<button class="fc ${back ? 'back' : ''}"><small>${back ? 'Mặt sau' : 'Tự trả lời trước, rồi bấm để lật'}</small><span>${linl(c[back ? 1 : 0])}</span></button><div class="lrow"><button class="lb" data-p>◀</button><button class="lb" data-n>▶</button><button class="lb pri" data-k>✓ Đã nhớ, bỏ thẻ này</button><button class="lb" data-s>Trộn</button><span class="muted">Còn ${D.length}/${all} thẻ</span></div>`;
    $q(box, '.fc').onclick = () => { back = !back; show(); $q(box, '.fc').focus(); };
    $q(box, '[data-p]').onclick = () => { i--; back = false; show(); }; $q(box, '[data-n]').onclick = () => { i++; back = false; show(); };
    $q(box, '[data-k]').onclick = () => { D.splice(i, 1); back = false; show(); }; $q(box, '[data-s]').onclick = () => { D = shuffle(D); i = 0; back = false; show(); };
  }; show();
};

/* ================= SẮP THỨ TỰ =================  mỗi dòng một bước, đúng thứ tự: "bước | giải thích" */
LABS.order = (box, src) => {
  const L = lines(src).map(parts);
  const start = () => { let k = 0, miss = 0; const mix = shuffle(L.map((_, i) => i));
    box.innerHTML = `<p class="muted">Bấm các bước theo đúng thứ tự, từ bước đầu tiên.</p>${mix.map(i => `<button class="lb oi" data-i="${i}">${linl(L[i][0])}</button>`).join('')}<div class="linfo">Bước 1 là gì?</div><div class="lrow"><button class="lb" data-r>↺ Trộn lại</button></div>`;
    const info = $q(box, '.linfo');
    $a(box, '.oi').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i < k) return; if (i === k) { k++; b.classList.add('done'); b.disabled = true; b.innerHTML = `<b>${k}.</b> ${linl(L[i][0])}`; info.className = 'linfo ok'; info.innerHTML = linl(L[i][1] || 'Đúng.') + (k === L.length ? ` <b>Xong! Sai ${miss} lần.</b>` : ''); $a(box, '.oi').sort((x, y) => (x.classList.contains('done') ? +x.dataset.i : 1e3) - (y.classList.contains('done') ? +y.dataset.i : 1e3)).forEach(x => info.before(x)); } else { miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); info.className = 'linfo no'; info.textContent = `Chưa phải bước ${k + 1}. Thử lại.`; } });
    $q(box, '[data-r]').onclick = start; };
  start();
};

/* ================= CHI PHÍ VÒNG ĐỜI ================= */
LABS.lifecost = box => {
  const D = [['Yêu cầu', 2], ['Đặc tả', 5], ['Thiết kế', 6], ['Lập trình', 5], ['Kiểm thử đơn vị', 7], ['Tích hợp', 8], ['Bảo trì', 67]], C = ['#3b82f6', '#ef4444', '#22a06b', '#8b5cf6', '#0891b2', '#f59e0b', '#94a3b8'];
  let on = 6; let a0 = -Math.PI / 2;
  const seg = D.map(([, v]) => { const a1 = a0 + v / 100 * 2 * Math.PI, P = (r, a) => `${110 + r * Math.cos(a)},${110 + r * Math.sin(a)}`; const d = `M${P(100, a0)} A100,100 0 ${v > 50 ? 1 : 0} 1 ${P(100, a1)} L${P(58, a1)} A58,58 0 ${v > 50 ? 1 : 0} 0 ${P(58, a0)} Z`; a0 = a1; return d; });
  const note = ['Rẻ nhất, nhưng sai ở đây thì mọi pha sau đều làm sai theo.', 'Biến nhu cầu thành phát biểu chính xác, kiểm thử được.', 'Quyết định cấu trúc: ảnh hưởng trực tiếp tới 67% phía sau.', 'Viết mã chỉ chiếm 5%! Đây là lý do môn này không phải môn lập trình.', 'Người lập trình tự kiểm từng đơn vị.', 'Ghép các phần lại: lỗi giao diện giữa các phần lộ ra ở đây.', 'Sửa lỗi, thích nghi môi trường mới, thêm chức năng, kéo dài suốt nhiều năm sau khi giao.'];
  const show = () => { box.innerHTML = `<div class="lcols"><svg viewBox="0 0 220 220" style="max-width:250px;margin:auto">${seg.map((d, i) => `<path d="${d}" fill="${C[i]}" data-i="${i}" style="cursor:pointer;opacity:${i === on ? 1 : .45}" stroke="var(--bg)" stroke-width="2"/>`).join('')}<text x="110" y="108" text-anchor="middle" font-size="30" font-weight="800" fill="var(--ink)">${D[on][1]}%</text><text x="110" y="130" text-anchor="middle" font-size="13" fill="var(--ink-2)">${D[on][0]}</text></svg><div>${D.map(([n, v], i) => `<button class="lb ${i === on ? 'on' : ''}" data-i="${i}" style="margin:3px"><span style="color:${C[i]}">■</span> ${n} ${v}%</button>`).join('')}<div class="linfo">${note[on]}</div></div></div>`; $a(box, '[data-i]').forEach(x => x.onclick = () => { on = +x.dataset.i; show(); }); };
  show();
};

/* ================= HIỂU SAI YÊU CẦU: BAO LÂU MỚI LỘ ================= */
LABS.latefeedback = box => {
  box.innerHTML = slider('lf', 'Hiểu sai một yêu cầu ở tháng', 0, 11.5, 1, .5) + `<div class="lrow"><label><input type="checkbox" id="lfp"> Có làm prototype cho khách xem ở cuối tháng 2</label></div><p><b>Thác nước</b></p><div class="tl" id="t1"></div><div class="tlm" id="m1"></div><p><b>Phát triển dần dần</b> (6 phần, mỗi phần 2 tháng)</p><div class="tl" id="t2"></div><div class="tlm" id="m2"></div><div class="linfo"></div><p class="muted">Mô hình minh họa, dự án 12 tháng. Giả định: khách chỉ phát hiện hiểu sai khi được dùng thử sản phẩm. Vạch đỏ = thời gian cả nhóm xây tiếp trên nền sai.</p>`;
  $q(box, '#t1').innerHTML = [['Yêu cầu', 2], ['Thiết kế', 3], ['Cài đặt', 4], ['Tích hợp & kiểm thử', 3]].map(([n, w]) => `<div style="width:${w / 12 * 100}%">${n}</div>`).join('');
  $q(box, '#t2').innerHTML = [1, 2, 3, 4, 5, 6].map(i => `<div style="width:16.67%">Phần ${i}</div>`).join('');
  const up = () => { const t = +$q(box, '#lf').value, p = $q(box, '#lfp').checked; $q(box, '#lfv').textContent = fmt(t); const w = p && t < 2 ? 2 : 12, i = Math.floor(t / 2) * 2 + 2; [['#m1', w], ['#m2', i]].forEach(([s, e]) => $q(box, s).innerHTML = `<i style="left:${t / 12 * 100}%;width:${(e - t) / 12 * 100}%"></i>`); $q(box, '.linfo').innerHTML = `Thác nước: lộ ra ở tháng ${w}, đã xây sai <b>${fmt(w - t)} tháng</b>. Dần dần: lộ ra ở tháng ${i}, xây sai <b>${fmt(i - t)} tháng</b>.${p && t < 2 ? ' Prototype giúp thác nước phát hiện sớm: đó chính là chiến lược <b>tránh thay đổi</b>.' : ''}`; };
  $a(box, 'input').forEach(x => x.oninput = up); up();
};

/* ================= XOẮN ỐC ================= */
LABS.spiral = box => {
  const S = ['Thiết lập mục tiêu', 'Đánh giá & giảm rủi ro', 'Phát triển & thẩm định', 'Lập kế hoạch vòng sau'];
  const L = [['Khái niệm vận hành', ['Có nên làm hệ thống này không? Nêu mục tiêu, phương án, ràng buộc.', 'Phân tích rủi ro lần đầu, dựng **prototype 1** để thử ý tưởng.', 'Viết concept of operation: hệ thống sẽ được dùng thế nào.', 'Lập kế hoạch yêu cầu và kế hoạch vòng đời.']], ['Yêu cầu phần mềm', ['Mục tiêu vòng này: chốt được yêu cầu.', 'Rủi ro: hiểu sai nhu cầu. Dựng **prototype 2** để làm rõ.', 'Viết yêu cầu phần mềm và thẩm định yêu cầu.', 'Lập kế hoạch phát triển.']], ['Thiết kế', ['Mục tiêu: chọn kiến trúc đáp ứng yêu cầu.', 'Rủi ro: hiệu năng, công nghệ. **Prototype 3**, mô phỏng, benchmark.', 'Thiết kế sản phẩm, rồi kiểm định thiết kế (V&V).', 'Lập kế hoạch tích hợp và kiểm thử.']], ['Xây dựng & triển khai', ['Mục tiêu: bản chạy thật.', 'Rủi ro còn lại được thử trên **prototype vận hành**.', 'Thiết kế chi tiết → lập trình → unit test → tích hợp → acceptance test → đưa vào dùng.', 'Duyệt dự án: dừng, hay đi tiếp một vòng cải tiến?']]];
  const P = t => { const a = Math.PI + t * Math.PI / 2, r = 14 + t * 10; return [200 + r * Math.cos(a), 185 + r * Math.sin(a)]; };
  let path = ''; for (let t = 0; t <= 16; t += .05) path += (t ? 'L' : 'M') + P(t).map(v => v.toFixed(1)); let k = 0;
  box.innerHTML = `<div class="lcols"><svg viewBox="0 0 400 370"><path d="M200,5 V365 M15,185 H385" stroke="var(--hair)" stroke-width="2"/>${[[20, 22, 'start'], [380, 22, 'end'], [380, 360, 'end'], [20, 360, 'start']].map((c, i) => `<text x="${c[0]}" y="${c[1]}" text-anchor="${c[2]}" font-size="12.5" font-weight="700" fill="var(--ink-2)" class="sc${i}">${S[i]}</text>`).join('')}<path d="${path}" fill="none" stroke="var(--hair)" stroke-width="5"/><path class="run" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/><circle r="8" fill="#dc2626"/></svg><div>${slider('sp', 'Đi dọc đường xoắn', 1, 16, 1)}<p class="big" id="spl"></p><div class="linfo"></div><p class="muted">Bán kính = chi phí tích lũy. Góc = hoạt động đang làm. Mỗi vòng = một pha, và vòng nào cũng đi qua phần tư “rủi ro”.</p></div></div>`;
  const up = () => { k = +$q(box, '#sp').value; const lp = Math.floor((k - 1) / 4), s = (k - 1) % 4; let d = ''; for (let t = 0; t <= k; t += .05) d += (t ? 'L' : 'M') + P(t).map(v => v.toFixed(1)); $q(box, '.run').setAttribute('d', d); const c = P(k); $q(box, 'circle').setAttribute('cx', c[0]); $q(box, 'circle').setAttribute('cy', c[1]); S.forEach((_, i) => $q(box, '.sc' + i).setAttribute('fill', i === s ? 'var(--accent)' : 'var(--ink-3)')); $q(box, '#spv').textContent = `${k}/16`; $q(box, '#spl').textContent = `Vòng ${lp + 1}: ${L[lp][0]}`; $q(box, '.linfo').innerHTML = `<b>${S[s]}.</b> ${linl(L[lp][1][s])}`; };
  $q(box, '#sp').oninput = up; up();
};

/* ================= RUP ================= */
LABS.rup = box => {
  const IT = ['Khởi tạo', 'E1', 'E2', 'C1', 'C2', 'CN', 'T1', 'T2'], PH = [['Inception', 1], ['Elaboration', 2], ['Construction', 3], ['Transition', 2]];
  const D = [['Business Modeling', [9, 5, 3, 2, 1, 1, 0, 0]], ['Requirements', [7, 9, 6, 4, 2, 2, 1, 0]], ['Analysis & Design', [3, 8, 8, 6, 5, 3, 1, 0]], ['Implementation', [1, 4, 6, 8, 9, 8, 3, 2]], ['Test', [1, 3, 4, 5, 6, 8, 5, 3]], ['Deployment', [0, 0, 1, 2, 3, 6, 9, 6]], ['Config & Change Mgmt', [1, 2, 3, 4, 5, 5, 6, 6]], ['Project Management', [5, 4, 4, 4, 4, 4, 4, 5]], ['Environment', [3, 4, 2, 2, 1, 1, 1, 1]]];
  const PT = ['**Inception**: thiết lập business case: ai tương tác với hệ thống, đóng góp gì cho tổ chức. Đóng góp quá ít thì có thể hủy dự án ngay sau pha này.', '**Elaboration**: hiểu bài toán, dựng kiến trúc, lập kế hoạch dự án, tìm các rủi ro chính.', '**Construction**: thiết kế, lập trình, kiểm thử. Xong pha này có phần mềm chạy được.', '**Transition**: đưa hệ thống từ nhóm phát triển sang người dùng, chạy trong môi trường thật.'], phOf = [0, 1, 1, 2, 2, 2, 3, 3];
  let on = 3; const X = 170, W = 65, R = 34;
  const hump = (v, r) => { const y0 = 40 + (r + 1) * R - 4, pt = v.map((a, i) => [X + i * W + W / 2, y0 - a * 2.9]); let d = `M${X},${y0}`; let px = X, py = y0; [...pt, [X + 8 * W, y0]].forEach(([x, y]) => { d += ` C${(px + x) / 2},${py} ${(px + x) / 2},${y} ${x},${y}`; px = x; py = y; }); return d + ' Z'; };
  const show = () => { let c = 0;
    box.innerHTML = `<div class="gscroll"><svg viewBox="0 0 700 372">${PH.map(([n, w]) => { const x = X + c * W; c += w; return `<rect x="${x}" y="2" width="${w * W}" height="18" fill="var(--sec)" stroke="var(--border)"/><text x="${x + w * W / 2}" y="15.5" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111">${n}</text>`; }).join('')}<rect x="${X + on * W}" y="20" width="${W}" height="330" fill="var(--doing)"/>${IT.map((n, i) => `<text x="${X + i * W + W / 2}" y="34" text-anchor="middle" font-size="11" fill="var(--ink-3)">${n}</text>`).join('')}${D.map(([n, v], r) => `<text x="${X - 8}" y="${40 + (r + 1) * R - 10}" text-anchor="end" font-size="12.5" fill="var(--ink)">${lesc(n)}</text><path d="${hump(v, r)}" fill="var(--accent)" fill-opacity=".55" stroke="var(--accent)"/>`).join('')}${IT.map((_, i) => `<rect class="cl" data-i="${i}" x="${X + i * W}" y="0" width="${W}" height="352" fill="transparent" style="cursor:pointer"/>`).join('')}</svg></div><div class="lrow">${IT.map((n, i) => `<button class="lb ${i === on ? 'on' : ''}" data-i="${i}">${n}</button>`).join('')}</div><div class="linfo">${linl(PT[phOf[on]])}<br>Ba workflow bận nhất ở vòng này: <b>${[...D].sort((a, b) => b[1][on] - a[1][on]).slice(0, 3).map(x => lesc(x[0])).join(', ')}</b>.</div><p class="muted">Độ cao vẽ lại gần đúng theo hình “bướu” trong slide 54, không phải số đo.</p>`;
    $a(box, '[data-i]').forEach(x => x.onclick = () => { on = +x.dataset.i; show(); }); };
  show();
};

/* ================= ĐƯỜNG GĂNG (CPM) =================  "Tên bộ dữ liệu: A::3 B:A:2 ..." mỗi dòng một bộ */
function cpm(T) {
  const by = Object.fromEntries(T.map(t => [t.id, t])); const order = [], st = {};
  const visit = id => { if (st[id] === 1) throw `Có vòng lặp phụ thuộc tại ${id}`; if (st[id] === 2) return; st[id] = 1; by[id].deps.forEach(d => { if (!by[d]) throw `${id} phụ thuộc “${d}” nhưng không có công việc này`; visit(d); }); st[id] = 2; order.push(id); };
  T.forEach(t => visit(t.id));
  order.forEach(id => { const t = by[id]; t.ES = Math.max(0, ...t.deps.map(d => by[d].EF)); t.EF = t.ES + t.d; t.lv = Math.max(-1, ...t.deps.map(d => by[d].lv)) + 1; t.suc = T.filter(x => x.deps.includes(id)).map(x => x.id); });
  const end = Math.max(...T.map(t => t.EF));
  [...order].reverse().forEach(id => { const t = by[id]; t.LF = Math.min(end, ...t.suc.map(s => by[s].LS)); t.LS = t.LF - t.d; t.TF = t.LS - t.ES; });
  T.forEach(t => { const es = t.suc.length ? Math.min(...t.suc.map(s => by[s].ES)) : end, lf = Math.max(0, ...t.deps.map(d => by[d].LF)); t.FF = es - t.EF; t.IF = Math.max(0, es - lf - t.d); });
  return {by, order, end};
}
LABS.cpm = (box, src) => {
  const P = lines(src).map(l => { const i = l.indexOf(':'); return {n: l.slice(0, i), t: l.slice(i + 1).trim().split(/\s+/).map(x => { const [id, d, k] = x.split(':'); return {id, deps: d ? d.split(',') : [], d: +k}; })}; });
  let cur = 0, T, hide = true;
  const load = i => { cur = i; T = P[i].t.map(t => ({...t, deps: [...t.deps]})); hide = true; show(); };
  const show = () => {
    let R, err; try { R = cpm(T); } catch (e) { err = String(e); }
    const crit = t => t.TF === 0;
    let net = '', gantt = '', calc = '';
    if (R) {
      // xếp cột theo mức; cung dài đi qua "nút ảo" ở cột giữa để không đè lên công việc khác
      const nl = Math.max(...T.map(t => t.lv)) + 1, col = Array.from({length: nl}, () => []), links = [];
      T.forEach(t => col[t.lv].push({id: t.id, h: 52, up: []}));
      const at = Object.fromEntries(col.flat().map(o => [o.id, o]));
      T.forEach(t => t.deps.forEach(d => { let prev = at[d]; const via = []; for (let l = R.by[d].lv + 1; l < t.lv; l++) { const v = {h: 14, up: [prev], l}; col[l].push(v); via.push(v); prev = v; } at[t.id].up.push(prev); links.push({a: d, b: t.id, via}); }));
      const H = Math.max(...col.map(c => c.reduce((s, o) => s + o.h + 20, 0))) + 4;
      const place = c => { let y = (H - c.reduce((s, o) => s + o.h + 20, 0)) / 2 + 10; c.forEach(o => { o.y = y; y += o.h + 20; }); };
      const mean = a => a.reduce((s, o) => s + o.y + o.h / 2, 0) / a.length;
      place(col[0]);
      for (let k = 0; k < 6; k++) {
        for (let l = 1; l < nl; l++) { col[l].forEach(o => { o.m = mean(o.up); }); col[l].sort((a, b) => a.m - b.m); place(col[l]); }
        if (k < 5) for (let l = nl - 2; l >= 0; l--) { col[l].forEach(o => { const dn = col[l + 1].filter(x => x.up.includes(o)); o.m = dn.length ? mean(dn) : o.y; }); col[l].sort((a, b) => a.m - b.m); place(col[l]); }
      }
      const X = l => 8 + l * 112, g = {w: Math.max(640, nl * 112 + 10), h: H, nodes: [], edges: []};
      T.forEach(t => g.nodes.push({id: t.id, x: X(t.lv), y: at[t.id].y, w: 74, h: 52, k: 'box', label: hide ? `${t.id}\\n${t.d} ngày` : `${t.id} · ${t.d}\\n${t.ES} → ${t.EF}`, desc: ''}));
      g.by = Object.fromEntries(g.nodes.map(n => [n.id, n]));
      links.forEach(k => g.edges.push({a: k.a, b: k.b, label: '', via: k.via.map(v => `${X(v.l)},${v.y + 7};${X(v.l) + 74},${v.y + 7}`).join(';')}));
      net = drawGraph(g);
      gantt = `<div class="gt" style="--u:${100 / R.end}%">${T.map(t => `<div class="gt-r"><b>${lesc(t.id)}</b><div class="gt-t"><i class="${crit(t) ? 'c' : ''}" style="left:${t.ES / R.end * 100}%;width:${t.d / R.end * 100}%">${t.d}</i>${t.TF ? `<i class="f" style="left:${t.EF / R.end * 100}%;width:${t.TF / R.end * 100}%"></i>` : ''}</div></div>`).join('')}<div class="gt-r"><span></span><div style="display:flex;justify-content:space-between" class="muted"><span>0</span><span>${R.end} ngày</span></div></div></div><p class="muted"><span style="color:#c2410c">■</span> công việc găng · <span style="color:var(--line)">■</span> không găng · khung nét đứt = thời gian dự trữ toàn phần</p>`;
      calc = '<b>Lượt đi (từ trái sang)</b>\n' + R.order.map(id => { const t = R.by[id]; return `${id}: ES = ${t.deps.length > 1 ? `max(${t.deps.map(d => `EF ${d} = ${R.by[d].EF}`).join(', ')}) = ` : t.deps.length ? `EF ${t.deps[0]} = ` : ''}${t.ES};  EF = ${t.ES} + ${t.d} = ${t.EF}`; }).join('\n') + `\nThời gian dự án = max(EF) = ${R.end}\n\n<b>Lượt về (từ phải sang)</b>\n` + [...R.order].reverse().map(id => { const t = R.by[id]; return `${id}: LF = ${t.suc.length > 1 ? `min(${t.suc.map(s => `LS ${s} = ${R.by[s].LS}`).join(', ')}) = ` : t.suc.length ? `LS ${t.suc[0]} = ` : 'kết thúc dự án = '}${t.LF};  LS = ${t.LF} − ${t.d} = ${t.LS};  TF = ${t.LS} − ${t.ES} = ${t.TF}`; }).join('\n');
    }
    box.innerHTML = `<div class="lrow">${P.map((p, i) => `<button class="lb ${i === cur ? 'on' : ''}" data-p="${i}">${lesc(p.n)}</button>`).join('')}</div><div class="lrow"><button class="lb pri" data-h>${hide ? 'Tôi đã tự tính xong, hiện đáp án' : 'Ẩn đáp án'}</button><button class="lb" data-add>+ Thêm công việc</button><span class="muted">Sửa được phụ thuộc và số ngày ngay trong bảng.</span></div>${err ? `<div class="linfo no">${lesc(err)}</div>` : net}
    <table><thead><tr><th>CV</th><th>Sau</th><th class="n">Ngày</th>${['ES', 'EF', 'LS', 'LF', 'TF', 'FF', 'IF'].map(h => `<th class="n">${h}</th>`).join('')}<th></th></tr></thead><tbody>${T.map((t, i) => `<tr class="${R && !hide && crit(t) ? 'crit' : ''}"><td><b>${lesc(t.id)}</b></td><td><input type="text" size="7" data-i="${i}" data-f="deps" value="${lesc(t.deps.join(','))}" aria-label="Phụ thuộc của ${lesc(t.id)}"></td><td><input type="number" min="0" style="width:62px" data-i="${i}" data-f="d" value="${t.d}" aria-label="Số ngày của ${lesc(t.id)}"></td>${['ES', 'EF', 'LS', 'LF', 'TF', 'FF', 'IF'].map(k => `<td class="n">${!R ? '' : hide ? '?' : t[k]}</td>`).join('')}<td><button class="lb" data-del="${i}" aria-label="Xóa ${lesc(t.id)}">×</button></td></tr>`).join('')}</tbody></table>
    ${R && !hide ? `<div class="linfo ok">Dự án sớm nhất xong sau <b>${R.end} ngày</b>. ${paths(R).length > 1 ? 'Có nhiều đường găng' : 'Đường găng'}: <b>${paths(R).map(p => lesc(p.join(' → '))).join('</b> và <b>')}</b>.</div>${gantt}<details><summary>Xem từng phép tính</summary><div class="logbox" style="max-height:340px">${calc}</div></details>` : ''}`;
    if (R && !hide) hiCrit(R);
    $a(box, '[data-p]').forEach(b => b.onclick = () => load(+b.dataset.p));
    $q(box, '[data-h]').onclick = () => { hide = !hide; show(); };
    $q(box, '[data-add]').onclick = () => { let k = 1; while (T.some(t => t.id === 'X' + k)) k++; T.push({id: 'X' + k, deps: [T.at(-1)?.id].filter(Boolean), d: 3}); show(); };
    $a(box, '[data-del]').forEach(b => b.onclick = () => { if (T.length < 2) return; const id = T[+b.dataset.del].id; T.splice(+b.dataset.del, 1); T.forEach(t => t.deps = t.deps.filter(d => d !== id)); show(); });
    $a(box, 'input').forEach(x => x.onchange = () => { const t = T[+x.dataset.i]; if (x.dataset.f === 'd') t.d = Math.max(0, +x.value || 0); else t.deps = x.value.split(/[,\s]+/).filter(Boolean); show(); });
  };
  const paths = R => { const out = [], go = (t, p) => { const n = t.suc.map(x => R.by[x]).filter(x => x.TF === 0 && x.ES === t.EF); if (n.length) n.forEach(x => go(x, [...p, x.id])); else out.push(p); }; T.filter(t => t.TF === 0 && t.ES === 0).forEach(t => go(t, [t.id])); return out.slice(0, 6); };
  const hiCrit = R => { const c = new Set(T.filter(t => t.TF === 0).map(t => t.id)); $a(box, '.gn').forEach(n => n.classList.toggle('on', c.has(n.dataset.id))); $a(box, '.ge').forEach(e => { const [a, b] = e.dataset.e.split('>'); e.classList.toggle('on', c.has(a) && c.has(b) && R.by[a].EF === R.by[b].ES); }); };
  load(0);
};

/* ================= ƯỚC LƯỢNG ================= */
LABS.cone = box => {
  const S = [['Khả thi', 4, .25], ['Yêu cầu', 2, .5], ['Thiết kế', 1.5, .67], ['Viết mã', 1.2, .85], ['Bàn giao', 1, 1]];
  box.innerHTML = slider('cx', 'Ước lượng ban đầu (người-tháng)', 5, 100, 20, 5) + slider('cs', 'Đang ở giai đoạn', 0, 4, 0) + `<svg viewBox="0 0 640 230"></svg><div class="linfo"></div><p class="muted">Hai mốc 4x–0,25x (khả thi) và x (bàn giao) lấy từ slide 26; các mốc giữa là giá trị minh họa.</p>`;
  const up = () => { const x = +$q(box, '#cx').value, s = +$q(box, '#cs').value; $q(box, '#cxv').textContent = x; $q(box, '#csv').textContent = `${s + 1}/5`; const Y = m => 115 - Math.log2(m) * 48, X = i => 60 + i * 135; $q(box, 'svg').innerHTML = `<polygon points="${S.map((a, i) => `${X(i)},${Y(a[1])}`).join(' ')} ${[...S].reverse().map((a, i) => `${X(4 - i)},${Y(a[2])}`).join(' ')}" fill="var(--doing)" stroke="var(--accent)" stroke-width="2"/><path d="M60,115 H600" stroke="var(--ink-3)" stroke-dasharray="4 4"/>${[4, 2, 1, .5, .25].map(m => `<text x="50" y="${Y(m) + 4}" text-anchor="end" font-size="12" fill="var(--ink-3)">${String(m).replace('.', ',')}x</text>`).join('')}${S.map((a, i) => `<text x="${X(i)}" y="226" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}" font-size="12" font-weight="${i === s ? 800 : 400}" fill="var(--ink)">${a[0]}</text>`).join('')}<path d="M${X(s)},${Y(S[s][1])} V${Y(S[s][2])}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>`; $q(box, '.linfo').innerHTML = `Ở giai đoạn <b>${S[s][0]}</b>, con số “${x}” thực ra nghĩa là từ <b>${fmt(x * S[s][2])}</b> đến <b>${fmt(x * S[s][1])}</b> người-tháng.`; };
  $a(box, 'input').forEach(i => i.oninput = up); up();
};
LABS.cocomo = box => {
  box.innerHTML = slider('ks', 'S: kích thước (KLOC)', 1, 200, 20) + slider('kb', 'b: số mũ độ phức tạp', 1, 1.24, 1.12, .01) + slider('kf', 'F: hệ số điều chỉnh', .5, 2, 1, .05) + slider('kl', 'Lương bình quân (triệu/người-tháng)', 10, 60, 25) + `<div class="lcols"><div><div class="muted">Nỗ lực E = 2,94 × S^b × F</div><div class="big" id="ke"></div></div><div><div class="muted">Chi phí nhân lực</div><div class="big" id="kc"></div></div><div><div class="muted">Nếu gấp đôi kích thước</div><div class="big" id="k2"></div></div></div><svg viewBox="0 0 640 190"></svg><div class="linfo"></div><p class="muted">A = 2,94 là hằng số Boehm đề xuất cho COCOMO II; b nằm trong 1,1–1,24 ở mô hình thiết kế sớm (giáo trình ch. 23.6). Đường đứt nét là trường hợp b = 1 để so sánh.</p>`;
  const up = () => { const v = i => +$q(box, i).value, s = v('#ks'), b = v('#kb'), f = v('#kf'), l = v('#kl'), E = (x, y = b) => 2.94 * x ** y * f; $q(box, '#ksv').textContent = s; $q(box, '#kbv').textContent = fmt(b, 2); $q(box, '#kfv').textContent = fmt(f, 2); $q(box, '#klv').textContent = l; $q(box, '#ke').textContent = fmt(E(s)) + ' người-tháng'; $q(box, '#kc').textContent = fmt(E(s) * l / 1000, 2) + ' tỷ đồng'; $q(box, '#k2').textContent = '×' + fmt(2 ** b, 2) + ' nỗ lực'; const mx = E(200), X = x => 40 + x * 2.9, Y = y => 165 - y / mx * 150, P = p => Array.from({length: 41}, (_, i) => `${i ? 'L' : 'M'}${X(i * 5).toFixed(1)},${Y(i ? E(i * 5, p) : 0).toFixed(1)}`).join(''); $q(box, 'svg').innerHTML = `<path d="M40,10 V165 H625" fill="none" stroke="var(--ink-3)"/><path d="${P(1)}" fill="none" stroke="var(--ink-3)" stroke-dasharray="5 5" stroke-width="2"/><path d="${P(b)}" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="${X(s)}" cy="${Y(E(s))}" r="7" fill="#dc2626"/><text x="332" y="184" text-anchor="middle" font-size="12" fill="var(--ink-3)">Kích thước (0 – 200 KLOC)</text><text x="46" y="18" font-size="12" fill="var(--ink-3)">Nỗ lực, đỉnh trục = ${fmt(mx, 0)}</text>`; $q(box, '.linfo').innerHTML = b > 1.005 ? `Vì b > 1, dự án lớn gấp đôi tốn <b>nhiều hơn gấp đôi</b> (×${fmt(2 ** b, 2)}): càng lớn càng tốn công giao tiếp, tích hợp, quản lý.` : 'Khi b = 1, nỗ lực tăng tuyến tính. Thực tế hiếm khi đẹp như vậy.'; };
  $a(box, 'input').forEach(i => i.oninput = up); up();
};
LABS.poker = box => {
  const C = [1, 2, 3, 5, 8, 13, 21], ST = [{s: 'Là khách, tôi muốn đặt lại mật khẩu qua email', v: [3, 3, 5, 3], lo: 'Đã có sẵn dịch vụ gửi mail, chỉ thêm một form.', hi: 'Phải lo token hết hạn và chống dò tài khoản.', f: 3}, {s: 'Là thu ngân, tôi muốn khách quét QR để thanh toán', v: [5, 13, 5, 8], lo: 'Đã có hàm util tạo mã QR rồi.', hi: 'Tính năng này đụng vào legacy database, và phải xử lý mất mạng giữa chừng.', f: 8}, {s: 'Là quản lý, tôi muốn “hệ thống báo cáo thông minh”', v: [5, 21, 8, 21], lo: 'Tôi hiểu là một bảng doanh thu theo ngày.', hi: 'Tôi hiểu là có dự báo bằng AI. “Thông minh” là gì?', f: 0}], N = ['An', 'Bình', 'Chi', 'Dũng'];
  let k = 0, me = null, r = 0;
  const show = () => { const s = ST[k], v = r === 2 ? s.v.map(() => s.f) : s.v, all = me ? [...s.v, me] : s.v, lo = Math.min(...all), hi = Math.max(...all), gap = C.indexOf(hi) - C.indexOf(lo);
    box.innerHTML = `<div class="lrow">${ST.map((_, i) => `<button class="lb ${i === k ? 'on' : ''}" data-s="${i}">Story ${i + 1}</button>`).join('')}</div><p><b>${lesc(s.s)}</b></p><p class="muted">Lá bài của bạn:</p><div class="pk">${C.map(c => `<button class="${me === c ? 'on' : ''}" data-c="${c}" ${r ? 'disabled' : ''}>${c}</button>`).join('')}</div><p class="muted">Cả nhóm:</p><div class="pk">${N.map((n, i) => `<div style="text-align:center;font-size:12px"><span class="${r ? '' : 'hid'}">${v[i] || '?'}</span>${n}</div>`).join('')}<div style="text-align:center;font-size:12px"><span class="${me ? 'on' : ''}">${me ?? '–'}</span>Bạn</div></div><div class="linfo">${!r ? 'Chọn một lá rồi lật bài. Mọi người úp bài để không ai bị ảnh hưởng bởi người nói trước.' : r === 1 ? (gap <= 1 ? `Điểm gần như đồng đều (${lo}–${hi}): chốt luôn.` : `Lệch lớn (${lo} và ${hi}). Người thấp nhất và cao nhất giải thích:<br>🔽 “${s.lo}”<br>🔼 “${s.hi}”`) : s.f ? `Sau khi thảo luận, nhóm bầu lại và thống nhất <b>${s.f}</b> điểm.` : 'Vẫn không thống nhất được, vì <b>story chưa rõ</b>. Kết quả đúng ở đây là trả story về cho Product Owner làm rõ tiêu chí chấp nhận, không phải lấy trung bình.'}</div><div class="lrow"><button class="lb pri" data-go ${me ? '' : 'disabled'}>${r === 0 ? 'Lật bài cùng lúc' : r === 1 && gap > 1 ? 'Thảo luận rồi bầu lại' : 'Chơi lại story này'}</button></div>`;
    $a(box, '[data-s]').forEach(b => b.onclick = () => { k = +b.dataset.s; me = null; r = 0; show(); }); $a(box, '[data-c]').forEach(b => b.onclick = () => { me = +b.dataset.c; show(); });
    $q(box, '[data-go]').onclick = () => { if (r === 0) r = 1; else if (r === 1 && gap > 1) r = 2; else { r = 0; me = null; } show(); }; };
  show();
};
LABS.comm = box => {
  box.innerHTML = slider('cn', 'Số người trong nhóm', 2, 16, 5) + `<div class="lcols"><div><p class="muted" style="text-align:center">Ai cũng nói với ai</p><svg viewBox="0 0 220 220" style="max-width:240px;margin:auto"></svg></div><div><p class="muted">Số kênh giao tiếp n(n − 1)/2</p><p class="big" id="ck"></p><p class="muted">Nếu chỉ nói qua trưởng nhóm (n − 1)</p><p class="big" id="ch"></p><div class="linfo"></div></div></div>`;
  const up = () => { const n = +$q(box, '#cn').value; $q(box, '#cnv').textContent = n; const P = Array.from({length: n}, (_, i) => [110 + 90 * Math.cos(i / n * 2 * Math.PI - 1.57), 110 + 90 * Math.sin(i / n * 2 * Math.PI - 1.57)]); let s = ''; P.forEach((a, i) => P.slice(i + 1).forEach(b => s += `<path d="M${a} L${b}" stroke="var(--accent)" stroke-opacity=".5"/>`)); $q(box, 'svg').innerHTML = s + P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="var(--sec)" stroke="var(--border)" stroke-width="2"/>`).join(''); const k = n * (n - 1) / 2; $q(box, '#ck').textContent = k; $q(box, '#ch').textContent = n - 1; $q(box, '.linfo').innerHTML = `Thêm 1 người nữa: thêm <b>${n} kênh</b> mới. ${n > 9 ? 'Nhóm cỡ này nên tách thành các nhóm con.' : 'Cỡ này giao tiếp trực tiếp còn ổn.'}`; };
  $q(box, '#cn').oninput = up; up();
};

/* ================= RỦI RO =================  "tên | xác suất 0-4 | ảnh hưởng 0-3 | chiến lược" */
LABS.risk = (box, src) => {
  const PR = ['Rất thấp <10%', 'Thấp 10–25%', 'Trung bình 25–50%', 'Cao 50–75%', 'Rất cao >75%'], IM = ['Không đáng kể', 'Có thể bỏ qua', 'Trầm trọng', 'Rất trầm trọng'], R = lines(src).map(l => { const [n, p, i, s] = parts(l); return {n, p: +p, i: +i, s}; }); let on = 0;
  const heat = v => v >= 9 ? '#fca5a5' : v >= 6 ? '#fdba74' : v >= 3 ? '#fde68a' : '#bbf7d0';
  const show = () => { const sc = r => (r.p + 1) * (r.i + 1), top = R.map((r, k) => [k, sc(r)]).sort((a, b) => b[1] - a[1]);
    box.innerHTML = `<div class="mx"><div class="h"></div>${IM.map(t => `<div class="h" style="min-height:26px">${t}</div>`).join('')}${[4, 3, 2, 1, 0].map(p => `<div class="h">${PR[p]}</div>` + [0, 1, 2, 3].map(i => `<div style="background:${heat((p + 1) * (i + 1))}">${R.map((r, k) => r.p === p && r.i === i ? `<button data-k="${k}" class="${k === on ? 'on' : ''}" title="${lesc(r.n)}">${k + 1}</button>` : '').join('')}</div>`).join('')).join('')}</div><p class="muted">Dọc: xác suất. Ngang: ảnh hưởng. Bấm vào số để chọn rủi ro.</p><p><b>${on + 1}. ${lesc(R[on].n)}</b></p><div class="lrow"><label>Xác suất <select data-f="p">${PR.map((t, i) => `<option value="${i}" ${R[on].p === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label>Ảnh hưởng <select data-f="i">${IM.map((t, i) => `<option value="${i}" ${R[on].i === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div><div class="linfo"><b>Ứng phó:</b> ${linl(R[on].s)}</div><p><b>Nên lo trước:</b> ${top.slice(0, 4).map(([k]) => `${k + 1}. ${lesc(R[k].n)}`).join(' · ')}</p>`;
    $a(box, '.mx button').forEach(b => b.onclick = () => { on = +b.dataset.k; show(); }); $a(box, 'select').forEach(s => s.onchange = () => { R[on][s.dataset.f] = +s.value; show(); }); };
  show();
};

/* ================= BƠM INSULIN ================= */
LABS.insulin = box => {
  box.innerHTML = slider('r0', 'r0 (hai lần đo trước)', 3, 7, 4, .1) + slider('r1', 'r1 (lần đo trước)', 3, 7, 4.5, .1) + slider('r2', 'r2 (hiện tại)', 3, 7, 6, .1) + `<div class="lcols"><svg viewBox="0 0 260 150"></svg><div><div class="muted">CompDose</div><div class="big"></div><div class="linfo"></div></div></div><table><thead><tr><th>Điều kiện</th><th>Hành động</th></tr></thead><tbody><tr><td>Mức đường giảm (r2 &lt; r1)</td><td>CompDose = 0</td></tr><tr><td>Mức đường ổn định (r2 = r1)</td><td>CompDose = 0</td></tr><tr><td>Tăng, nhưng tốc độ tăng giảm: (r2 − r1) &lt; (r1 − r0)</td><td>CompDose = 0</td></tr><tr><td>Tăng, tốc độ tăng không đổi hoặc tăng: (r2 − r1) ≥ (r1 − r0)</td><td>CompDose = round((r2 − r1)/4); nếu bằng 0 thì = MinimumDose</td></tr></tbody></table><p class="muted">Lab giả định MinimumDose = 1. Vùng an toàn 3–7 theo slide 33.</p>`;
  const up = () => { const [a, b, c] = ['r0', 'r1', 'r2'].map(i => { const v = Math.round($q(box, '#' + i).value * 10); $q(box, `#${i}v`).textContent = fmt(v / 10); return v; }); let row, d = 0, t; if (c < b) { row = 0; t = 'Đường đang giảm: bơm thêm sẽ gây hạ đường huyết.'; } else if (c === b) { row = 1; t = 'Đường ổn định: không cần bơm.'; } else if (c - b < b - a) { row = 2; t = `Tăng ${fmt((c - b) / 10)} < lần trước ${fmt((b - a) / 10)}: đà tăng đang chậm lại, cơ thể tự điều chỉnh.`; } else { row = 3; const r = Math.round((c - b) / 40); d = r || 1; t = `round(${fmt((c - b) / 10)} / 4) = ${r}${r ? '' : ' → dùng MinimumDose = 1'}.`; } $a(box, 'tbody tr').forEach((r, i) => r.classList.toggle('hl', i === row)); $q(box, '.big').textContent = d + ' đơn vị'; $q(box, '.linfo').textContent = t; const Y = v => 140 - (v / 10 - 2.5) * 27; $q(box, 'svg').innerHTML = `<rect x="20" y="${Y(70)}" width="230" height="${Y(30) - Y(70)}" fill="var(--done)" opacity=".5"/><path d="M50,${Y(a)} L135,${Y(b)} L220,${Y(c)}" fill="none" stroke="var(--accent)" stroke-width="3"/>${[a, b, c].map((v, i) => `<circle cx="${50 + i * 85}" cy="${Y(v)}" r="6" fill="#dc2626"/><text x="${50 + i * 85}" y="${Y(v) - 11}" text-anchor="middle" font-size="12" fill="var(--ink)">r${i}</text>`).join('')}`; };
  $a(box, 'input').forEach(i => i.oninput = up); up();
};

/* ================= OBSERVER ================= */
LABS.observer = box => {
  const st = {A: 40, B: 25, C: 15, D: 20}, C = ['#3b82f6', '#f59e0b', '#22a06b', '#ef4444'], O = [{n: 'PieView', on: true}, {n: 'BarView', on: true}, {n: 'TableView', on: false}]; O.forEach(o => o.s = {...st}); let log = 'subject.attach(PieView)\nsubject.attach(BarView)';
  const view = (o, i) => { const v = Object.entries(o.s), t = v.reduce((a, b) => a + b[1], 0) || 1; if (i === 0) { let a = -Math.PI / 2; return `<svg viewBox="0 0 120 120" style="max-width:120px">${v.map(([, x], k) => { const b = a + Math.min(x / t, .9999) * 2 * Math.PI, d = `M60,60 L${60 + 52 * Math.cos(a)},${60 + 52 * Math.sin(a)} A52,52 0 ${x / t > .5 ? 1 : 0} 1 ${60 + 52 * Math.cos(b)},${60 + 52 * Math.sin(b)} Z`; a = b; return `<path d="${d}" fill="${C[k]}"/>`; }).join('')}</svg>`; } if (i === 1) return `<svg viewBox="0 0 120 120" style="max-width:120px">${v.map(([n, x], k) => `<rect x="${8 + k * 28}" y="${104 - x}" width="20" height="${x}" fill="${C[k]}"/><text x="${18 + k * 28}" y="117" font-size="11" text-anchor="middle" fill="var(--ink)">${n}</text>`).join('')}</svg>`; return `<div style="font:14px/1.7 monospace">${v.map(([n, x]) => `${n}: ${x}`).join('<br>')}</div>`; };
  const draw = () => { $q(box, '.ov').innerHTML = O.map((o, i) => `<figure style="opacity:${o.on ? 1 : .35}">${view(o, i)}<label><input type="checkbox" data-o="${i}" ${o.on ? 'checked' : ''}> ${o.n}</label></figure>`).join(''); $a(box, '[data-o]').forEach(c => c.onchange = () => { const o = O[+c.dataset.o]; o.on = c.checked; log += `\nsubject.${o.on ? 'attach' : 'detach'}(${o.n})`; if (o.on) o.s = {...st}; draw(); }); const l = $q(box, '.logbox'); l.textContent = log; l.scrollTop = 1e6; };
  box.innerHTML = `<p><b>Subject</b> (giữ trạng thái)</p>${Object.entries(st).map(([k, v]) => slider('ob' + k, k, 0, 80, v)).join('')}<p><b>Observers</b> (bỏ tick để detach)</p><div class="dials ov"></div><div class="logbox"></div>`;
  Object.keys(st).forEach(k => { const i = $q(box, '#ob' + k), v = $q(box, `#ob${k}v`); v.textContent = st[k]; i.oninput = () => { st[k] = +i.value; v.textContent = i.value; O.forEach(o => { if (o.on) o.s = {...st}; }); draw(); }; i.onchange = () => { log += `\nsetState(${k}=${i.value}) → notify()` + O.filter(o => o.on).map(o => `\n   ${o.n}.update()`).join('') + (O.some(o => o.on) ? '' : '\n   (không ai đăng ký)'); draw(); }; });
  draw();
};

/* ================= PIPE & FILTER ================= */
LABS.pipes = box => {
  const F = {trim: ['Bỏ dấu câu', 'text', 'text', x => x.replace(/[.,!?;:]/g, '')], low: ['Chữ thường', 'text', 'text', x => x.toLowerCase()], split: ['Tách từ', 'text', 'list', x => x.split(/\s+/).filter(Boolean)], stop: ['Bỏ từ dừng', 'list', 'list', x => x.filter(w => !['là', 'và', 'của', 'một', 'các', 'có'].includes(w.toLowerCase()))], count: ['Đếm tần suất', 'list', 'map', x => Object.entries(x.reduce((a, w) => (a[w] = (a[w] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]).map(([w, n]) => `${w}×${n}`)]};
  let P = ['trim', 'low', 'split', 'stop', 'count'], txt = 'Phần mềm là chương trình, dữ liệu và tài liệu. Phần mềm có các tài liệu.';
  const show = () => { let v = txt, ty = 'text', bad = false; const row = (n, t, c) => `<div class="pp-op">${n} <span class="muted">[${t}]</span></div><div class="pp-chips">${c}</div>`; let h = `<div class="pp-step">${row('Đầu vào', 'text', `<span>${lesc(v)}</span>`)}</div>`;
    P.forEach((k, i) => { const [n, a, b, f] = F[k]; const ctl = `<button class="lb" data-u="${i}" ${i ? '' : 'disabled'} aria-label="Đưa ${n} lên trước">↑</button> <button class="lb" data-d="${i}" aria-label="Bỏ ${n}">×</button> `; h += '<div class="pp-step"><div class="pp-arrow">↓ pipe</div>'; if (bad) h += `<div class="pp-op">${ctl}<b>${n}</b></div><div class="pp-chips"><span class="empty">không chạy tới</span></div>`; else if (a !== ty) { bad = true; h += `<div class="pp-op">${ctl}<b>${n}</b></div><div class="linfo no">Filter này cần đầu vào kiểu <b>${a}</b> nhưng nhận được <b>${ty}</b>. Đây đúng là nhược điểm của mẫu: các filter phải thống nhất định dạng dữ liệu.</div>`; } else { v = f(v); ty = b; h += row(ctl + `<b>${n}</b>`, b, (Array.isArray(v) ? v : [v]).map(x => `<span>${lesc(x)}</span>`).join('')); } h += '</div>'; });
    box.innerHTML = `<textarea rows="2" style="width:100%" aria-label="Văn bản đầu vào">${lesc(txt)}</textarea>${h}<div class="lrow">${Object.keys(F).filter(k => !P.includes(k)).map(k => `<button class="lb" data-a="${k}">+ ${F[k][0]}</button>`).join('')}<button class="lb" data-r>↺ Như ban đầu</button></div>`;
    $q(box, 'textarea').onchange = e => { txt = e.target.value; show(); }; $a(box, '[data-u]').forEach(b => b.onclick = () => { const i = +b.dataset.u; [P[i - 1], P[i]] = [P[i], P[i - 1]]; show(); }); $a(box, '[data-d]').forEach(b => b.onclick = () => { P.splice(+b.dataset.d, 1); show(); }); $a(box, '[data-a]').forEach(b => b.onclick = () => { P.push(b.dataset.a); show(); }); $q(box, '[data-r]').onclick = () => LABS.pipes(box); };
  show();
};

/* ================= PHÂN VÙNG TƯƠNG ĐƯƠNG ================= */
LABS.grading = box => {
  const mk = (o = {}) => (e, c) => { const {emax = 75, cmax = 25, neg = true, A = 70, Aop = 0, Cc = 30, B = 50} = o; if ((neg && (e < 0 || c < 0)) || e > emax || c > cmax) return 'FM'; const t = e + c; return t >= A + Aop ? 'A' : t >= B ? 'B' : t >= Cc ? 'C' : 'D'; };
  const good = mk(), M = [['Dùng > 70 thay vì ≥ 70', mk({Aop: 1})], ['Quên chặn điểm c/w lớn hơn 25', mk({cmax: 1e9})], ['Quên chặn số âm', mk({neg: false})], ['Ngưỡng C viết nhầm thành 31', mk({Cc: 31})], ['Chặn exam từ 75 trở lên (đáng ra 75 hợp lệ)', mk({emax: 74})]];
  const V = [['exam hợp lệ 0–75', (e, c) => e >= 0 && e <= 75], ['exam < 0', e => e < 0], ['exam > 75', e => e > 75], ['c/w hợp lệ 0–25', (e, c) => c >= 0 && c <= 25], ['c/w < 0', (e, c) => c < 0], ['c/w > 25', (e, c) => c > 25], ...[['A: tổng 70–100', 'A'], ['B: tổng 50–69', 'B'], ['C: tổng 30–49', 'C'], ['D: tổng 0–29', 'D']].map(([n, g]) => [n, (e, c) => good(e, c) === g])];
  let T = [];
  const show = () => { const cov = V.map(v => T.some(t => v[1](t.e, t.c))), kill = M.map(m => T.findIndex(t => m[1](t.e, t.c) !== good(t.e, t.c)));
    box.innerHTML = `<div class="lrow"><label>exam <input type="number" id="ge" style="width:80px" value="50"></label><label>c/w <input type="number" id="gc" style="width:80px" value="20"></label><label>Bạn mong đợi <select id="gx">${['A', 'B', 'C', 'D', 'FM'].map(x => `<option>${x}</option>`).join('')}</select></label><button class="lb pri" data-t>Chạy test</button><button class="lb" data-r>Xóa hết</button></div>${T.length ? `<table><thead><tr><th>#</th><th class="n">exam</th><th class="n">c/w</th><th class="n">tổng</th><th>mong đợi</th><th>thực tế</th><th></th></tr></thead><tbody>${T.map((t, i) => `<tr><td>${i + 1}</td><td class="n">${t.e}</td><td class="n">${t.c}</td><td class="n">${t.e + t.c}</td><td>${t.x}</td><td>${good(t.e, t.c)}</td><td>${t.x === good(t.e, t.c) ? '✓' : '✗ bạn đọc đặc tả sai, xem lại'}</td></tr>`).join('')}</tbody></table>` : ''}<div class="lcols"><div><p><b>Phân vùng đã phủ: ${cov.filter(Boolean).length}/10</b></p><div class="meter"><i style="width:${cov.filter(Boolean).length * 10}%"></i></div>${V.map((v, i) => `<div style="font-size:14px">${cov[i] ? '✅' : '⬜'} ${lesc(v[0])}</div>`).join('')}</div><div><p><b>Bản cài đặt có lỗi bị bộ test bắt: ${kill.filter(k => k >= 0).length}/5</b></p><div class="meter"><i style="width:${kill.filter(k => k >= 0).length * 20}%"></i></div>${M.map((m, i) => `<div style="font-size:14px">${kill[i] >= 0 ? `🎯 ${lesc(m[0])} (test #${kill[i] + 1})` : `🐛 Lỗi ẩn số ${i + 1} chưa bị bắt`}</div>`).join('')}</div></div><div class="linfo">${cov.every(Boolean) && kill.some(k => k < 0) ? 'Bạn đã phủ hết phân vùng mà vẫn còn lỗi thoát. Các lỗi này nằm ở <b>biên</b>: thử tổng đúng bằng 70, đúng 30, exam đúng 75.' : kill.every(k => k >= 0) ? 'Bộ test của bạn bắt được cả 5 lỗi. Đây là bộ test tốt, không phải vì nhiều mà vì chọn đúng chỗ.' : 'Mục tiêu: ít test nhất mà phủ đủ 10 phân vùng và bắt đủ 5 lỗi ẩn.'}</div>`;
    $q(box, '[data-t]').onclick = () => { const e = parseInt($q(box, '#ge').value), c = parseInt($q(box, '#gc').value); if (isNaN(e) || isNaN(c)) return; T.push({e, c, x: $q(box, '#gx').value}); show(); $q(box, '#ge').value = e; $q(box, '#gc').value = c; $q(box, '#ge').focus(); }; $q(box, '[data-r]').onclick = () => { T = []; show(); }; };
  show();
};

/* ================= TẢI ================= */
LABS.load = box => {
  box.innerHTML = slider('lu', 'Người dùng đồng thời', 50, 1500, 300, 50) + slider('lc', 'Sức chứa máy chủ', 400, 1400, 800, 100) + `<svg viewBox="0 0 640 220"></svg><div class="linfo"></div><p class="muted">Mô hình xếp hàng đơn giản để minh họa hình dạng đường cong: thời gian = 0,3 s / (1 − tải/sức chứa).</p>`;
  const up = () => { const u = +$q(box, '#lu').value, c = +$q(box, '#lc').value; $q(box, '#luv').textContent = u; $q(box, '#lcv').textContent = c; const f = x => x >= c * .985 ? 20 : .3 / (1 - x / c), X = x => 40 + x / 1500 * 585, Y = y => 190 - Math.min(y, 6) / 6 * 175; let d = ''; for (let x = 0; x <= 1500; x += 10) { if (f(x) > 6) break; d += (x ? 'L' : 'M') + X(x) + ',' + Y(f(x)); } const t = f(u), lim = c * .85; $q(box, 'svg').innerHTML = `<path d="M40,10 V190 H625" fill="none" stroke="var(--ink-3)"/><path d="M40,${Y(2)} H625" stroke="#dc2626" stroke-dasharray="6 5"/><text x="620" y="${Y(2) - 6}" text-anchor="end" font-size="12" fill="#dc2626">yêu cầu: ≤ 2 giây</text><rect x="${X(c)}" y="10" width="${625 - X(c) > 0 ? 625 - X(c) : 0}" height="180" fill="#dc2626" opacity=".1"/><path d="${d}" fill="none" stroke="var(--accent)" stroke-width="3"/><circle cx="${X(u)}" cy="${Y(t)}" r="7" fill="#dc2626"/><text x="332" y="212" text-anchor="middle" font-size="12" fill="var(--ink-3)">Người dùng đồng thời (0 – 1500)</text>`; const i = $q(box, '.linfo'); i.className = 'linfo ' + (t <= 2 ? 'ok' : 'no'); i.innerHTML = t > 6 ? `<b>Quá tải.</b> Vùng này là <b>stress test</b>: câu hỏi không còn là “nhanh không” mà là “hỏng thế nào”: từ chối lịch sự hay làm mất dữ liệu?` : `Thời gian đáp ứng ≈ <b>${fmt(t, 2)} giây</b>. ${t <= 2 ? 'Đạt yêu cầu.' : 'Vượt ngưỡng.'} Hệ thống chịu được tối đa khoảng ${fmt(lim, 0)} người trong ngưỡng 2 giây.`; };
  $a(box, 'input').forEach(i => i.oninput = up); up();
};

/* ================= SPRINT ================= */
LABS.sprint = box => {
  const PB = [['Đăng nhập', 3, 'cao'], ['Tìm kiếm sách', 5, 'cao'], ['Giỏ hàng', 5, 'cao'], ['Thanh toán QR', 8, 'cao'], ['Mã giảm giá', 3, 'vừa'], ['Đánh giá sao', 3, 'vừa'], ['Gợi ý sách', 8, 'thấp'], ['Xuất báo cáo', 5, 'thấp']], V = 20, EV = {3: ['Môi trường test hỏng nửa ngày. Scrum Master xử lý để nhóm khỏi bị gián đoạn.', .4], 5: ['Giám đốc muốn chen thêm tính năng mới. Scrum Master từ chối: đưa vào product backlog, xét ở sprint sau.', 1], 7: ['Một thành viên bị ốm. Cặp lập trình còn lại nắm được code nên vẫn làm tiếp.', .6]};
  let sel = new Set([0, 1, 2]), day = 0, rem = [], log = '';
  const tot = () => [...sel].reduce((a, i) => a + PB[i][1], 0);
  const show = () => { const t = day ? rem[0] : tot(), X = d => 45 + d * 57, Y = p => 170 - p / Math.max(t, 1) * 150; const left = rem.at(-1) ?? t; let acc = t - left; const done = [...sel].map(i => { const ok = acc >= PB[i][1] - .01; acc -= PB[i][1]; return [i, ok]; });
    box.innerHTML = day === 0 ? `<p><b>Sprint planning.</b> Velocity trung bình của nhóm là <b>${V} điểm</b>/sprint. Chọn story từ product backlog (đã xếp theo ưu tiên):</p>${PB.map(([n, p, u], i) => `<label class="si" style="cursor:pointer"><span><input type="checkbox" data-i="${i}" ${sel.has(i) ? 'checked' : ''}> ${n} <span class="muted">ưu tiên ${u}</span></span><b>${p}</b></label>`).join('')}<div class="linfo ${tot() > V ? 'no' : 'ok'}">Sprint backlog: <b>${tot()}</b>/${V} điểm. ${tot() > V ? 'Nhận quá velocity: khả năng cao không xong hết. Thử xem sao!' : tot() < V - 6 ? 'Còn khá trống, có thể nhận thêm.' : 'Vừa sức.'}</div><div class="lrow"><button class="lb pri" data-go ${sel.size ? '' : 'disabled'}>Bắt đầu sprint 10 ngày</button></div>`
      : `<svg viewBox="0 0 640 200"><path d="M45,15 V170 H620" fill="none" stroke="var(--ink-3)"/><path d="M${X(0)},${Y(t)} L${X(10)},${Y(0)}" stroke="var(--ink-3)" stroke-dasharray="5 5" stroke-width="2"/><path d="${rem.map((r, d) => `${d ? 'L' : 'M'}${X(d)},${Y(r)}`).join('')}" fill="none" stroke="var(--accent)" stroke-width="3"/>${rem.map((r, d) => `<circle cx="${X(d)}" cy="${Y(r)}" r="4" fill="var(--accent)"/>`).join('')}${Array.from({length: 11}, (_, d) => `<text x="${X(d)}" y="186" text-anchor="middle" font-size="11" fill="var(--ink-3)">${d}</text>`).join('')}<text x="40" y="24" text-anchor="end" font-size="11" fill="var(--ink-3)">${t}</text><text x="600" y="30" text-anchor="end" font-size="12" fill="var(--ink-3)">Burndown: điểm còn lại. Nét đứt = lý tưởng</text></svg><div class="logbox">${lesc(log)}</div><div class="lrow">${rem.length <= 10 ? '<button class="lb pri" data-n>Daily Scrum → ngày tiếp theo</button>' : ''}<button class="lb" data-r>↺ Lập lại sprint</button></div>${rem.length > 10 ? `<div class="linfo ${left > .01 ? 'no' : 'ok'}"><b>Sprint review.</b> Xong: ${done.filter(d => d[1]).map(d => PB[d[0]][0]).join(', ') || 'chưa có gì'}. ${left > .01 ? `Chưa xong: ${done.filter(d => !d[1]).map(d => PB[d[0]][0]).join(', ')} → quay về product backlog, <b>không kéo dài sprint</b>.` : ''}<br>Velocity sprint này: <b>${done.filter(d => d[1]).reduce((a, d) => a + PB[d[0]][1], 0)}</b> điểm (chỉ tính story hoàn thành 100%).<br><b>Retrospective:</b> ${tot() > V ? 'lần sau chọn việc theo velocity thật, không theo mong muốn.' : 'giữ nhịp này; bàn cách để môi trường test ổn định hơn.'}</div>` : ''}`;
    $a(box, '[data-i]').forEach(c => c.onchange = () => { const i = +c.dataset.i; c.checked ? sel.add(i) : sel.delete(i); sel = new Set([...sel].sort((a, b) => a - b)); show(); });
    const b = (s, f) => { const e = $q(box, s); if (e) e.onclick = f; }; b('[data-go]', () => { day = 1; rem = [tot()]; log = 'Ngày 0: chốt sprint goal và sprint backlog.'; show(); }); b('[data-r]', () => { day = 0; rem = []; show(); });
    b('[data-n]', () => { const d = rem.length, e = EV[d], sp = 2.25 * (e ? e[1] : 1); rem.push(Math.max(0, rem.at(-1) - sp)); log += `\nNgày ${d}: ${e ? e[0] : ['làm tiếp, không vướng.', 'tích hợp liên tục, test xanh.'][d % 2]}`; show(); const l = $q(box, '.logbox'); l.scrollTop = 1e6; }); };
  show();
};

/* ================= AGILE HAY HOẠCH ĐỊNH =================  "câu hỏi | cực agile | cực kế hoạch" */
LABS.balance = (box, src) => {
  const Q = lines(src).map(parts), P = {'Startup 5 người, app mới': [0, 1, 1, 0, 1, 1, 0, 0, 0], 'Phanh ABS trên ô tô': [3, 4, 4, 4, 4, 2, 2, 3, 4], 'Thay hệ kế toán trường ĐH': [2, 3, 3, 3, 3, 2, 2, 2, 2]};
  box.innerHTML = `<div class="lrow"><span class="muted">Ví dụ:</span>${Object.keys(P).map(k => `<button class="lb" data-p="${k}">${k}</button>`).join('')}</div>${Q.map((q, i) => `<div style="margin:10px 0"><div style="font-size:14.5px;font-weight:600">${linl(q[0])}</div><div style="display:grid;grid-template-columns:1fr minmax(110px,170px) 1fr;gap:10px;align-items:center;font-size:12.5px;color:var(--ink-2)"><span style="text-align:right">${linl(q[1])}</span><input type="range" min="0" max="4" value="2" data-i="${i}" aria-label="${lesc(q[0])}"><span>${linl(q[2])}</span></div></div>`).join('')}<svg viewBox="0 0 600 60"></svg><div class="linfo"></div>`;
  const I = $a(box, 'input'); const up = () => { const v = I.map(x => +x.value), s = v.reduce((a, b) => a + b, 0) / (4 * v.length); $q(box, 'svg').innerHTML = `<defs><linearGradient id="blg"><stop offset="0" stop-color="#22a06b"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><rect x="60" y="22" width="480" height="14" rx="7" fill="url(#blg)"/><circle cx="${60 + s * 480}" cy="29" r="12" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/><text x="60" y="13" font-size="14" fill="var(--ink)">Agile</text><text x="540" y="13" text-anchor="end" font-size="14" fill="var(--ink)">Kế hoạch</text>`; $q(box, '.linfo').innerHTML = (s < .35 ? 'Nghiêng về <b>linh hoạt</b>: Scrum/XP, phát hành sớm, tài liệu vừa đủ.' : s > .65 ? 'Nghiêng về <b>hoạch định sẵn</b>: đặc tả và thiết kế chi tiết trước, tài liệu đầy đủ cho bên duyệt và bên bảo trì.' : 'Nên <b>kết hợp</b>: chốt kiến trúc và yêu cầu cốt lõi trước, phần còn lại làm theo vòng lặp.') + ' Đây là gợi ý để bàn luận, không phải công thức.'; };
  I.forEach(x => x.oninput = up); $a(box, '[data-p]').forEach(b => b.onclick = () => { P[b.dataset.p].forEach((v, i) => { if (I[i]) I[i].value = v; }); up(); }); up();
};

/* ================= 5 KIỂU TƯƠNG TÁC ================= */
LABS.styles = box => {
  const S = [['Thao tác trực tiếp', 'Kéo kim đồng hồ. Trực quan, dễ học, nhưng khó cài đặt và khó chỉnh thật chính xác.'], ['Chọn menu', 'Không gõ sai được, nhưng chậm với người thạo và rối khi nhiều lựa chọn.'], ['Điền form', 'Đơn giản, kiểm tra được dữ liệu, nhưng tốn chỗ trên màn hình.'], ['Ngôn ngữ lệnh', 'Mạnh, nhanh với người thạo; khó học, báo lỗi kém.'], ['Ngôn ngữ tự nhiên', 'Ai cũng dùng được, dễ mở rộng; phải gõ nhiều và hệ thống có thể hiểu sai.']]; let m = 0, n = 0, t0 = Date.now();
  const done = (h, p) => { const f = $q(box, '.linfo'), ok = h === 6 && p === 30; f.className = 'linfo ' + (ok ? 'ok' : 'no'); f.innerHTML = ok ? `✓ Đã đặt 06:30. Bạn dùng <b>${n} thao tác</b>, ${fmt((Date.now() - t0) / 1000)} giây. ${S[m][1]}` : `Hiện là ${String(h).padStart(2, '0')}:${String(p).padStart(2, '0')}, chưa phải 06:30.`; }, err = t => { const f = $q(box, '.linfo'); f.className = 'linfo no'; f.innerHTML = t; };
  const show = () => { n = 0; t0 = Date.now(); box.innerHTML = `<p>Cùng một việc: <b>đặt báo thức 06:30</b>. Thử cả 5 kiểu.</p><div class="lrow">${S.map((s, i) => `<button class="lb ${i === m ? 'on' : ''}" data-m="${i}">${s[0]}</button>`).join('')}</div><div class="ui" style="padding:12px 0"></div><div class="linfo">Bắt đầu đi.</div>`; $a(box, '[data-m]').forEach(b => b.onclick = () => { m = +b.dataset.m; show(); }); const u = $q(box, '.ui');
    if (m === 0) { let v = 540; const dr = () => { const a = v / 720 * 2 * Math.PI - Math.PI / 2, b = v % 60 / 60 * 2 * Math.PI - Math.PI / 2; $q(u, 'svg').innerHTML = `<circle cx="80" cy="80" r="74" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="3"/>${[12, 3, 6, 9].map((h, i) => `<text x="${80 + 58 * Math.sin(i * Math.PI / 2)}" y="${85 - 58 * Math.cos(i * Math.PI / 2)}" text-anchor="middle" font-size="14" fill="var(--ink)">${h}</text>`).join('')}<path d="M80,80 L${80 + 36 * Math.cos(a)},${80 + 36 * Math.sin(a)}" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M80,80 L${80 + 56 * Math.cos(b)},${80 + 56 * Math.sin(b)}" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>`; }; u.innerHTML = '<svg viewBox="0 0 160 160" style="max-width:190px;margin:auto;touch-action:none;cursor:grab"></svg><p class="muted" style="text-align:center">Kéo quanh mặt đồng hồ để xoay kim giờ</p>'; const sv = $q(u, 'svg'); let dn = false; const mv = e => { const r = sv.getBoundingClientRect(); let a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) + Math.PI / 2; if (a < 0) a += 2 * Math.PI; v = Math.round(a / 2 / Math.PI * 144) * 5 % 720; dr(); }; sv.onpointerdown = e => { dn = true; n++; sv.setPointerCapture(e.pointerId); mv(e); }; sv.onpointermove = e => dn && mv(e); sv.onpointerup = () => { dn = false; done(Math.floor(v / 60), v % 60); }; dr(); }
    if (m === 1) { let h; const mn = (o, f) => { u.innerHTML = `<div class="lrow">${o.map(x => `<button class="lb">${x}</button>`).join('')}</div>`; $a(u, 'button').forEach((b, i) => b.onclick = () => { n++; f(i); }); }; const a = () => mn(['Đồng hồ ▸', 'Lịch ▸', 'Cài đặt ▸'], i => i ? err('Nhầm menu. Quay lại từ đầu.') : mn(['Hẹn giờ', 'Báo thức mới ▸'], j => j ? mn(['5 giờ', '6 giờ', '7 giờ', '8 giờ'], k => { h = 5 + k; mn(['00', '15', '30', '45'], q => { done(h, q * 15); a(); }); }) : err('Hẹn giờ không phải báo thức.'))); a(); }
    if (m === 2) { u.innerHTML = '<div class="lrow"><label>Giờ <input type="number" min="0" max="23" value="9" style="width:70px"></label><label>Phút <input type="number" min="0" max="59" value="0" style="width:70px"></label><button class="lb pri">Lưu</button></div>'; const [a, b] = $a(u, 'input'); [a, b].forEach(x => x.onchange = () => n++); $q(u, 'button').onclick = () => { n++; a.checkValidity() && b.checkValidity() && a.value !== '' && b.value !== '' ? done(+a.value, +b.value) : err('Giờ phải từ 0–23, phút từ 0–59.'); }; }
    if (m > 2) { u.innerHTML = `<div class="lrow"><input type="text" style="flex:1" placeholder="${m === 3 ? 'gõ: alarm set 06:30' : 'vd: đánh thức tôi lúc 6 rưỡi sáng'}" aria-label="Lệnh"><button class="lb pri">Enter</button></div>`; const i = $q(u, 'input'), go = () => { n++; const s = i.value.trim().toLowerCase(); if (m === 3) { const r = s.match(/^alarm set (\d{1,2}):(\d{2})$/); r ? done(+r[1], +r[2]) : err(`<code>${lesc(s.split(' ')[0] || '')}: syntax error</code> (kiểu báo lỗi quen thuộc của dòng lệnh)`); } else { const r = s.match(/(\d{1,2})\s*(?:h|:|giờ)?\s*(rưỡi|\d{1,2})?/); if (!r) err('Xin lỗi, tôi chưa hiểu. Bạn muốn đặt lúc mấy giờ?'); else { let h = +r[1]; if (/tối|chiều/.test(s) && h < 12) h += 12; done(h, r[2] === 'rưỡi' ? 30 : +(r[2] || 0)); } } }; $q(u, 'button').onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); }; } };
  show();
};
LABS.dials = box => {
  box.innerHTML = slider('dv', 'Nhiệt độ lò (°C)', 0, 100, 62) + `<div class="lrow"><button class="lb pri">▶ Cho giá trị tự thay đổi</button><span class="muted">Ngưỡng nguy hiểm: 80 °C</span></div><div class="dials"></div><div class="linfo">Khi số nhảy liên tục, bạn nhìn vào đâu để biết “sắp nguy hiểm chưa”? Còn khi cần ghi đúng giá trị vào sổ?</div>`; let tm; const i = $q(box, '#dv'), b = $q(box, 'button');
  const up = () => { const v = +i.value, c = v >= 80 ? '#dc2626' : 'var(--accent)', a = (v / 100 * 270 - 225) * Math.PI / 180, p = v / 100 * 2 * Math.PI - Math.PI / 2; $q(box, '#dvv').textContent = v; $q(box, '.dials').innerHTML = `<figure><div class="big" style="font-size:38px;color:${c}">${v}°</div>Số (digital)</figure><figure><svg viewBox="0 0 100 100" width="96"><circle cx="50" cy="50" r="46" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="3"/><path d="M${50 + 38 * Math.cos(-9 * Math.PI / 180)},${50 + 38 * Math.sin(-9 * Math.PI / 180)} A38,38 0 0 1 ${50 + 38 * Math.cos(Math.PI / 4)},${50 + 38 * Math.sin(Math.PI / 4)}" stroke="#dc2626" stroke-width="6" fill="none"/><path d="M50,50 L${50 + 34 * Math.cos(a)},${50 + 34 * Math.sin(a)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>Đồng hồ kim</figure><figure><svg viewBox="0 0 100 100" width="90"><circle cx="50" cy="50" r="46" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="3"/>${v ? `<path d="M50,50 L50,4 A46,46 0 ${v > 50 ? 1 : 0} 1 ${50 + 46 * Math.cos(Math.min(p, 4.71))},${50 + 46 * Math.sin(Math.min(p, 4.71))} Z" fill="${c}"/>` : ''}</svg>Biểu đồ tròn</figure><figure><svg viewBox="0 0 40 110" width="38"><rect x="13" y="5" width="14" height="82" rx="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/><rect x="16" y="${85 - v * .77}" width="8" height="${v * .77 + 6}" fill="${c}"/><circle cx="20" cy="95" r="12" fill="${c}"/></svg>Nhiệt kế</figure><figure><svg viewBox="0 0 160 30" width="160"><rect x="2" y="8" width="156" height="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/><rect x="2" y="8" width="${v * 1.56}" height="14" fill="${c}"/><path d="M${2 + 80 * 1.56},3 V27" stroke="#dc2626" stroke-width="2"/></svg>Thanh ngang</figure>`; };
  i.oninput = up; b.onclick = () => { if (tm) { clearInterval(tm); tm = 0; b.textContent = '▶ Cho giá trị tự thay đổi'; return; } b.textContent = '⏸ Dừng'; tm = setInterval(() => { if (!box.isConnected) return clearInterval(tm); i.value = Math.max(5, Math.min(98, +i.value + Math.round(Math.random() * 16 - 7.4))); up(); }, 450); }; up();
};
LABS.memory = box => {
  let n = 5, best = 0, ch = false, s = '';
  const idle = m => { box.innerHTML = `<p>${m}</p><div class="lrow"><button class="lb pri">Hiện ${n} chữ số trong ${fmt(1 + n * .25)} giây</button><label><input type="checkbox" ${ch ? 'checked' : ''}> Gom nhóm 3 số</label><span class="muted">Kỷ lục: ${best}</span></div>`; $q(box, 'input').onchange = e => ch = e.target.checked; $q(box, 'button').onclick = go; };
  const go = () => { s = Array.from({length: n}, () => Math.floor(Math.random() * 10)).join(''); box.innerHTML = `<p class="big" style="text-align:center;font-size:40px;letter-spacing:.12em">${ch ? s.replace(/(\d{3})(?=\d)/g, '$1 ') : s}</p>`; setTimeout(() => { if (!box.isConnected) return; box.innerHTML = '<div class="lrow"><input type="text" inputmode="numeric" autocomplete="off" placeholder="Gõ lại dãy số" aria-label="Dãy số"><button class="lb pri">Kiểm tra</button></div>'; const i = $q(box, 'input'); i.focus(); const ck = () => { if (i.value.replace(/\s/g, '') === s) { best = Math.max(best, n); n++; idle(`✓ Đúng ${s.length} chữ số. Tăng lên ${n}.`); } else { const a = s; n = Math.max(4, n - 1); idle(`✗ Đáp án là ${a}. Đa số người bắt đầu sai quanh 7 chữ số. Thử bật “gom nhóm”.`); } }; $q(box, 'button').onclick = ck; i.onkeydown = e => { if (e.key === 'Enter') ck(); }; }, 1000 + n * 250); };
  idle('Con người giữ được khoảng 7 mục trong trí nhớ ngắn hạn. Thử với chính bạn.');
};

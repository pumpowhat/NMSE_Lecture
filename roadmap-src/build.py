#!/usr/bin/env python3
"""Gộp shell.html + các file nội dung (*.md) thành một index.html duy nhất."""
import html, json, re, sys, pathlib, zipfile

HERE = pathlib.Path(__file__).parent
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / "index.html"

def inline(s):
    parts = re.split(r'(`[^`]+`)', s)
    out = []
    for p in parts:
        if p.startswith('`') and p.endswith('`') and len(p) > 1:
            out.append('<code>' + html.escape(p[1:-1]) + '</code>')
        else:
            p = html.escape(p, quote=False)
            p = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', p)
            p = re.sub(r'(^|[\s(“])\*(?=[^\s*])([^*|]*?[^\s*.])\*(?=[\s.,;:)”?!]|$)', r'\1<i>\2</i>', p)
            p = re.sub(r'\[([^\]]+)\]\((#[^)]+)\)', r'<a href="\2">\1</a>', p)
            p = re.sub(r'\[([^\]]+)\]\(([^)#][^)]*)\)', r'<a href="\2" target="_blank" rel="noopener">\1</a>', p)
            out.append(p)
    return ''.join(out)

import visuals
visuals._inline = inline

LAB_USED = set()
DIRS = {'S/': 'Slides-20261223T155333Z-1-001/Slides/', 'D/': 'Reading Documents-20261223T160239Z-1-001/Reading Documents/'}
LOCAL = re.compile(r'SE10_IS_chapter|ITviec_Salary')  # có bản quyền: chỉ mở được trong máy, không đẩy lên repo công khai

def md(text):
    lines = text.split('\n')
    out, i = [], 0
    while i < len(lines):
        ln = lines[i]
        m = re.match(r'^::::tabs\s*(.*)$', ln)
        if m:  # ::::tabs … == Tên tab … ::::  (bên trong là nội dung bình thường)
            tabs = []; i += 1
            while lines[i].strip() != '::::':
                if lines[i].startswith('== '): tabs.append([lines[i][3:].strip(), []])
                elif tabs: tabs[-1][1].append(lines[i])
                i += 1
            i += 1
            btn = ''.join(f'<button class="tb-b{" on" if k == 0 else ""}" data-i="{k}" role="tab">{inline(t)}</button>' for k, (t, _) in enumerate(tabs))
            pane = ''.join(f'<div class="tb-p{" on" if k == 0 else ""}" role="tabpanel">{md(chr(10).join(b))}</div>' for k, (_, b) in enumerate(tabs))
            title = f'<div class="vis-title">{inline(m.group(1))}</div>' if m.group(1) else ''
            out.append(f'<div class="tabs">{title}<div class="tb-bar" role="tablist">{btn}</div>{pane}</div>')
            continue
        m = re.match(r'^:::lab\s+(\w+)\s*(.*)$', ln)
        if m:  # :::lab ten Tiêu đề … :::   nội dung thô được chuyển cho labs.js
            buf = []; i += 1
            while lines[i].strip() != ':::':
                buf.append(lines[i]); i += 1
            i += 1
            LAB_USED.add(m.group(1))
            out.append(f'<div class="lab" data-lab="{m.group(1)}" data-src="{html.escape(chr(10).join(buf))}"><div class="lab-t"><span>🧪 Thực hành</span>{inline(m.group(2))}</div><div class="lab-b"></div></div>')
            continue
        m = re.match(r'^:::(\w+)\s*(.*)$', ln)
        if m:
            kind, arg = m.group(1), m.group(2).strip()
            buf = []; i += 1
            while i < len(lines) and lines[i].strip() != ':::':
                buf.append(lines[i]); i += 1
            i += 1
            block = (f'<div class="vis blk"><div class="vis-title">{inline(arg)}</div>{md(chr(10).join(buf))}</div>' if kind == 'block' else visuals.BLOCKS[kind](buf, arg))
            if kind == 'phone' and 'solo' not in arg.split() and out and out[-1].startswith('<pre'):
                out[-1] = '<div class="side">' + out[-1] + block + '</div>'
            else:
                out.append(block)
            continue
        if ln.startswith('```'):
            lang = ln[3:].strip() or 'none'
            buf = []; i += 1
            while i < len(lines) and not lines[i].startswith('```'):
                buf.append(lines[i]); i += 1
            i += 1
            out.append(f'<pre><code class="language-{lang}">' + html.escape('\n'.join(buf)) + '</code></pre>')
            continue
        if not ln.strip():
            i += 1; continue
        if ln.startswith('### '):
            out.append('<h3>' + inline(ln[4:]) + '</h3>'); i += 1; continue
        if ln.startswith('## '):
            out.append('<h2>' + inline(ln[3:]) + '</h2>'); i += 1; continue
        if ln.startswith('~ '):  # flow: ~ A > B > C
            steps = [inline(x.strip()) for x in ln[2:].split(' > ')]
            out.append('<div class="flow">' + '<em>→</em>'.join(f'<span>{s}</span>' for s in steps) + '</div>')
            i += 1; continue
        if ln.startswith('<'):
            buf = []
            while i < len(lines) and lines[i].strip():
                buf.append(lines[i]); i += 1
            out.append('\n'.join(buf)); continue
        if ln.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')]); i += 1
            head, body = rows[0], [r for r in rows[1:] if not re.match(r'^:?-+:?$', r[0])]
            t = '<table><thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr></thead><tbody>'
            t += ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body)
            out.append(t + '</tbody></table>'); continue
        for pfx, cls in (('> ', 'note'), ('! ', 'warn')):
            if ln.startswith(pfx):
                buf = []
                while i < len(lines) and lines[i].startswith(pfx):
                    buf.append(lines[i][2:]); i += 1
                out.append(f'<div class="{cls}">' + ''.join(f'<p>{inline(b)}</p>' for b in buf) + '</div>')
                break
        else:
            m = re.match(r'^(- |\d+\. )', ln)
            if m:
                tag = 'ul' if m.group(1) == '- ' else 'ol'
                items = []
                while i < len(lines) and re.match(r'^(- |\d+\. )', lines[i]):
                    items.append(re.sub(r'^(- |\d+\. )', '', lines[i])); i += 1
                start = '' if tag == 'ul' else f' start="{m.group(1).rstrip(". ")}"'
                out.append(f'<{tag}{start}>' + ''.join(f'<li>{inline(x)}</li>' for x in items) + f'</{tag}>')
                continue
            buf = []
            while i < len(lines) and lines[i].strip() and not re.match(r'^(#|```|:::|- |\d+\. |> |! |\||<|~ )', lines[i]):
                buf.append(lines[i]); i += 1
            out.append('<p>' + inline(' '.join(buf)) + '</p>')
            continue
    return '\n'.join(out)

def parse_mcq(text, tid):
    """Khối trắc nghiệm sau dòng %%%: ## nhóm, Q: câu hỏi, * đáp án đúng, - đáp án sai, = giải thích."""
    groups, cur = [], None
    for ln in text.strip().split('\n'):
        tag, rest = ln[:2], ln[2:].strip()
        if not ln.strip():
            continue
        if ln.startswith('## '):
            groups.append({'title': ln[3:].strip(), 'items': []})
        elif tag == 'Q:':
            cur = {'q': rest, 'o': [], 'a': None, 'e': ''}
            groups[-1]['items'].append(cur)
        elif tag == '* ':
            assert cur['a'] is None, f'{tid}: hai đáp án đúng: {cur["q"]}'
            cur['a'] = len(cur['o']); cur['o'].append(rest)
        elif tag == '- ':
            cur['o'].append(rest)
        elif tag == '= ':
            cur['e'] = rest
        else:
            raise ValueError(f'{tid}: dòng không hợp lệ: {ln}')
    for g in groups:
        for it in g['items']:
            assert it['a'] is not None and len(it['o']) == 4 and len(set(it['o'])) == 4 and it['e'], f'{tid}: câu thiếu dữ liệu: {it["q"]}'
            it['q'], it['e'], it['o'] = inline(it['q']), inline(it['e']), [inline(o) for o in it['o']]
    return groups

sections, topics = [], []
for f in sorted(HERE.glob('[0-9]*.md')):
    for block in re.split(r'^@@\s*', f.read_text(encoding='utf8'), flags=re.M)[1:]:
        head, _, rest = block.partition('\n---\n')
        meta = {'src': [], 'deep': []}
        for ln in head.strip().split('\n'):
            k, _, v = ln.partition(':')
            k, v = k.strip(), v.strip()
            if k == 'src':
                p = [x.strip() for x in v.split('|')]
                for a, b in DIRS.items():
                    if p[1].startswith(a): p[1] = b + p[1][2:]
                meta['src'].append({'label': p[0], 'path': p[1], **({'page': int(p[2])} if len(p) > 2 else {}), **({'local': True} if LOCAL.search(p[1]) else {})})
            elif k == 'deep':
                p = [x.strip() for x in v.split('|')]
                meta['deep'].append({'label': p[0], 'href': p[1]})
            else:
                meta[k] = v
        if meta.get('kind') == 'section':
            sections.append({k: meta[k] for k in ('id', 'title', 'week', 'desc')})
            continue
        rest, _, mcq = rest.partition('\n%%%\n')
        if mcq:
            meta['mcq'] = parse_mcq(mcq, meta['id'])
        body, _, quiz = rest.partition('\n???\n')
        meta['body'] = md(body)
        meta['quiz'] = []
        for qa in re.split(r'^Q:\s*', quiz, flags=re.M)[1:]:
            q, _, a = qa.partition('\nA:')
            meta['quiz'].append([inline(q.strip()), inline(a.strip())])
        topics.append(meta)

# phần "Học theo từng slide": slides/<deck>.md ghép vào cuối bài; mọi slide phải được giảng hoặc khai báo bỏ qua (dòng x)
DECKS = {'00': '00-Intro.pdf', '01': '01-Overview.pdf', '02': '02- Process.pdf', '03': '03-ProjectManagement.pdf', '04': '04- RequirementEngineering.pdf',
         '05': '05-Modeling.pdf', '06': '06-Architectural Design.pdf', '07': '07-OODesign.pdf', '08': '08-UserInterface.pdf', '09': '09-Testing.pdf', '10': '10-AgileMethod.pdf'}
# bản pptx năm nay: không kết xuất được cả slide, nên chỉ có các hình trích từ slide (slides-img/pN/<slide>[-k].webp)
PPTX = {'p1': 'S/01-Overview-Part 2.pptx', 'p2': 'S/Quy trinh phan mem.pptx', 'p3': 'S/Quan ly du an.pptx', 'p4': 'S/Quan ly yeu cau.pptx', 'p5': 'S/mo hinh hoa.pptx',
        'p6': 'S/thiet ke kien truc.pptx', 'p7': 'D/Architecture/Software Design.pptx', 'p9': 'S/Testing With AI Assist.pptx'}
walk, by_id = {}, {t['id']: t for t in topics}
for key, pdf in {**DECKS, **PPTX}.items():
    f, px, imd = HERE / 'slides' / f'{key}.md', key in PPTX, OUT.parent / 'slides-img' / key
    src = DIRS[pdf[:2]] + pdf[2:] if px else DIRS['S/'] + pdf
    total = sum(1 for n in zipfile.ZipFile(OUT.parent / src).namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)) if px else len(list(imd.glob('*.webp')))
    if not f.exists(): print(f'CHƯA GIẢNG deck {key}: {total} slide'); continue
    seen, text = set(), f.read_text(encoding='utf8')
    for m in re.findall(r'^x (.+)$', text, re.M): seen |= {int(x) for x in m.split()}
    for block in re.split(r'^@ ', text, flags=re.M)[1:]:
        tid, _, rest = block.partition('\n'); tid = tid.strip()
        assert tid in by_id, f'slides/{key}.md: không có bài {tid}'
        for part in re.split(r'^# ', rest, flags=re.M)[1:]:
            head, _, txt = part.partition('\n'); rng, _, title = head.partition(' ')
            nums = []
            for r in rng.split(','):
                a, _, b = r.partition('-'); nums += range(int(a), int(b or a) + 1)
            assert max(nums) <= total, f'{key}: slide {rng} vượt quá {total}'
            if seen & set(nums): print(f'GIẢNG LẶP deck {key}:', sorted(seen & set(nums)))
            seen |= set(nums)
            pics = [(n, p) for n in nums for p in ([f'{n}.webp'] + [f'{n}-{k}.webp' for k in range(2, 6)] if px else [f'{n}.webp']) if (imd / p).exists()]
            imgs = ''.join(f'<button class="sl-i" data-k="{key}" data-n="{n}" data-pdf="{html.escape(src)}{"" if px else f"#page={n}"}"><img loading="lazy"{"" if px else ' width="960" height="720"'} src="slides-img/{key}/{p}" alt="Slide {n}, {html.escape(title)}"><span>{n}</span></button>' for n, p in pics)
            tag = 'Slide ' + rng.replace('-', '–') + (' · ' + inline(pathlib.Path(src).name) if px else '')
            walk.setdefault(tid, []).append((key, nums, f'<section class="slw{"" if pics else " noim"}">' + (f'<div class="sl-im{" two" if key == "p6" and len(pics) == 2 else ""}">{imgs}</div>' if pics else '') + f'<div class="sl-t"><h3><small>{tag}</small>{inline(title)}</h3><div class="sl-b">{md(txt)}</div></div></section>'))
    miss = sorted(set(range(1, total + 1)) - seen)
    if miss: print(f'CHƯA GIẢNG deck {key}:', miss)
for tid, w in walk.items():
    n = sum(len(x[1]) for x in w)
    by_id[tid]['body'] = f'<p class="sl-jump"><button class="lb" data-sljump>↓ Học theo từng slide ({n} slide kèm lời giảng)</button></p>' + by_id[tid]['body'] + \
        f'<h2 class="sl-h">Học theo từng slide</h2><div class="sl-bar"><span class="muted">{n} slide của thầy cô. Bấm ảnh để phóng to.</span><button class="lb" data-slhide>Ẩn lời giảng để tự giảng lại</button></div>' + ''.join(x[2] for x in w)

# kiểm tra đường dẫn tới slide / trang có sẵn
root = OUT.parent
missing = []
for t in topics:
    for s in t['src']:
        if not (root / s['path']).exists(): missing.append((t['id'], s['path']))
    for d in t['deep']:
        if not (root / d['href'].split('#')[0]).exists(): missing.append((t['id'], d['href']))
    if t['sec'] not in {s['id'] for s in sections}: missing.append((t['id'], 'section ' + t['sec']))
if missing:
    print('MISSING:', *missing, sep='\n  ')

data = 'SECTIONS.push(...' + json.dumps(sections, ensure_ascii=False) + ');\nTOPICS.push(...' + json.dumps(topics, ensure_ascii=False) + ');'
data = data.replace('</', '<\\/')
labs = (HERE / 'labs.js').read_text(encoding='utf8')
for name in sorted(LAB_USED):
    if not re.search(rf'^LABS\.{name}\s*=', labs, re.M): print('THIẾU LAB:', name)
ids = [t['id'] for t in topics]
assert len(ids) == len(set(ids)), 'trùng id bài'
for t in topics:
    for ref in re.findall(r'href="#/t/([\w-]+)"', t['body'] + str(t['quiz'])):
        if ref not in ids: print('LINK HỎNG:', t['id'], '->', ref)
shell = (HERE / 'shell.html').read_text(encoding='utf8')
OUT.write_text(shell.replace('<!--DATA-->', '<script>\n' + data + '\n</script>').replace('/*LABS*/', labs).replace('/*LABCSS*/', (HERE / 'labs.css').read_text(encoding='utf8')), encoding='utf8')
print(f'{len(sections)} sections, {len(topics)} topics -> {OUT} ({OUT.stat().st_size//1024} KB)')

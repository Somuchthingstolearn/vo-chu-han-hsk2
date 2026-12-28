"""Tạo js/data-hsk3.js … js/data-hsk7.js và js/grammar.js.
Cách dùng: python3 scripts/build-data.py <thư mục chứa vi.txt và g1.json … g7-9.json>
Nguồn: https://github.com/krmanik/HSK-3.0 (CC BY-SA 4.0), đại cương HSK 11/2025."""
import json, re, sys, unicodedata, pathlib
from collections import Counter, defaultdict
D = pathlib.Path(sys.argv[1]); R = pathlib.Path(__file__).resolve().parent.parent
HAN = re.compile(r'[\u3400-\u9fff]')
han = lambda s: ''.join(HAN.findall(s))
errs = []
def load_raw(f, n):
    t = (R/'js'/f).read_text(); return [l.split('|') for l in t.split('`')[1].strip().split('\n')]
h2 = load_raw('data-hsk2.js', 9); h1 = load_raw('data-hsk1.js', 4)

# --- Âm Hán Việt theo từng chữ
hv = {}
for w, r in [(x[1], x[3]) for x in h2] + [(x[0], x[2]) for x in h1]:
    p = r.split(', ')[0].split(' ')
    if len(p) == len(w):
        for c, y in zip(w, p): hv.setdefault(c, y.lower())
for c, y in re.findall(r'([\u3400-\u9fff])([^\u3400-\u9fff\s]+)', (R/'content/hanviet.txt').read_text()): hv.setdefault(c, y)

hv.update({'好': 'hảo', '思': 'tư', '将': 'tương', '应': 'ứng', '处': 'xứ', '为': 'vị', '中': 'trung', '兴': 'hứng'})
# Chữ đa âm: âm Hán Việt đổi theo pinyin
POLY = dict(x.split('=') for x in '''长zhǎng=trưởng 重chóng=trùng 乐yuè=nhạc 行háng=hàng 便pián=tiện 降xiáng=hàng 朝zhāo=triêu 传zhuàn=truyện 恶wù=ố 好hào=hiếu
中zhòng=trúng 假jià=giá 参shēn=sâm 藏zàng=tạng 佛fó=phật 弹tán=đàn 调diào=điệu 处chǔ=xử 数shǔ=sổ 分fèn=phận 难nàn=nạn 兴xīng=hưng 相xiàng=tướng 将jiàng=tướng
曾zēng=tăng 更gēng=canh 当dàng=đáng 干gàn=cán 冠guān=quan 会kuài=kế 应yīng=ưng 为wéi=vi 乘shèng=thặng'''.split())
def hanviet(s, raw):
    sy = [unicodedata.normalize('NFC', x) for x in raw.split()]
    return ' '.join((POLY.get(c + sy[i].lower()) if len(sy) == len(s) else None) or hv.get(c, c) for i, c in enumerate(s))

def join(p):  # "lǎo hǔ" -> "lǎohǔ"
    out = ''
    for s in p.split():
        first = unicodedata.normalize('NFD', s)[0].lower()
        out += ("'" if out and first in 'aeo' else '') + s
    return out
rows = [l.split('\t') for l in unicodedata.normalize('NFC', (D/'vi.txt').read_text()).strip().split('\n')]
levels = defaultdict(dict); read = defaultdict(Counter)
for lv, s, t, p, m in rows:
    p = p.replace('Oū', 'Ōu')  # lỗi đặt dấu trong tệp nguồn
    raw = p; p = join(p); read[s][p] += 1; lv = lv[0]
    if lv in '12': continue
    m = m.replace('|', '/').strip(); d = levels[lv]
    if (s, p) in d:
        if m not in d[s, p][1].split('; '): d[s, p][1] += '; ' + m
    else: d[s, p] = [t if t != s else '', m, raw]
for lv, d in levels.items():
    seen = Counter(); out = []
    for (s, p), (t, m, raw) in d.items():
        miss = [c for c in s if c not in hv]
        if miss: errs.append(f'thiếu Hán Việt {s}: {miss}')
        out.append('|'.join([s, p, hanviet(s, raw), m, t]))
    (R/f'js/data-hsk{lv}.js').write_text(f'// Từ vựng HSK {"7–9" if lv=="7" else lv} (đại cương 11/2025). Mỗi dòng: chữ|pinyin|Hán Việt|nghĩa|phồn thể\n// Nguồn: github.com/krmanik/HSK-3.0, CC BY-SA 4.0. Tệp do scripts/build-data.py tạo.\nHSK_RAW[{lv}] = `\n' + '\n'.join(out) + '\n`;\n')
    print('HSK', lv, len(out), 'từ')

# --- Pinyin cho câu ví dụ ngữ pháp
pin = {}
for w, ps in read.items(): pin[w] = ps.most_common(1)[0][0]
for x in h1: pin[x[0]] = x[1]
for x in h2: pin[x[1]] = x[2]
pin.update({'得':'de','地':'de','着':'zhe','了':'le','还':'hái','为':'wèi','过':'guo','只':'zhǐ','长':'cháng','都':'dōu','好':'hǎo','会':'huì','当':'dāng','重':'zhòng','难':'nán','干':'gàn','教':'jiāo','上':'shàng','里':'li','种':'zhǒng','吧':'ba','吗':'ma','呢':'ne','啊':'a','嘛':'ma','便':'biàn','倒':'dào','行':'xíng','一':'yī','不':'bù','那':'nà','哪':'nǎ','处':'chù','大':'dà','看':'kàn','中':'zhōng','没':'méi','数':'shù','少':'shǎo','相':'xiāng','给':'gěi','对':'duì','散':'sàn','分':'fēn','更':'gèng','几':'jǐ','转':'zhuǎn','差':'chà','空':'kōng','划':'huà','过去':'guòqù','起来':'qǐlái','箱':'xiāng','玩儿':'wánr','北京':'běijīng','英语':'yīngyǔ','没事儿':'méishìr','看看':'kànkan','走走':'zǒuzou','十二':"shí'èr",'下来':'xiàlái','小王':'xiǎowáng','杯':'bēi','早点儿':'zǎodiǎnr','谢':'xiè','点儿':'diǎnr','话':'huà','知':'zhī','疑':'yí','忽':'hū','言':'yán','语':'yǔ','也罢':'yěbà','视':'shì','犯不着':'fànbuzháo'})
used = Counter()
def tok_pin(tok):
    m = re.search(r'\{(.+?)\}', tok)
    if m: return m.group(1)
    w = han(tok)
    if w in pin: 
        if len(w) == 1 and len(read[w]) > 1: used[w] += 1
        return pin[w]
    out, i = '', 0
    while i < len(w):
        for n in range(len(w)-i, 0, -1):
            if w[i:i+n] in pin: out += pin[w[i:i+n]]; i += n; break
        else: errs.append(f'không có pinyin: {w}'); return '?'
    if len(w) > 1: print('  ghép pinyin', w, out)
    return out
def sent(zh, where, target=None):
    toks = [t for t in zh.split(' ') if t]; res = []
    for t in toks:
        if not han(t):
            if not res: errs.append(f'{where}: dấu câu đứng đầu'); continue
            res[-1][0] += t; continue
        res.append([re.sub(r'\{.+?\}', '', t), tok_pin(t), '{' in t])
    for x in res:  # từ đang học phải mang đúng âm của mục từ
        if target and han(x[0]) == target[0] and not x[2]: x[1] = target[1]
    for i, (t, p, fixed) in enumerate(res):
        w = han(t)
        if fixed: continue
        if w == '不' and '\u0300' in first_syl(res[i+1][1] if i+1 < len(res) else ''): res[i][1] = 'bú'
        if len(w) > 1 and w[0] == '不': res[i][1] = ('bú' if '\u0300' in first_syl(p[2:]) else 'bù') + p[2:]
        if len(w) > 1 and w[0] == '一': res[i][1] = ('yí' if '\u0300' in first_syl(p[2:]) else 'yì') + p[2:]
        if w == '一' and i+1 < len(res) and t == '一': res[i][1] = 'yí' if '\u0300' in first_syl(res[i+1][1]) or res[i+1][1] == 'gè' else 'yì'
    return [' '.join(x[0] for x in res), ' '.join(x[1] for x in res)]
def first_syl(p):
    d = unicodedata.normalize('NFD', p); m = re.match(r"[^aeiou]*[aeiou\u0300-\u036f]+", d); return m.group(0) if m else ''
G = []; lv = cat = None
for f in ('grammar-1-4.txt', 'grammar-5-9.txt'):
    for l in (R/'content'/f).read_text().strip().split('\n'):
        if l.startswith('== '): lv = int(l[3:]); continue
        if l.startswith('# '): cat = l[2:]; continue
        p = l.split('|')
        if len(p) < 5 or len(p) % 2 == 0 or not all(p): errs.append('sai số cột: ' + l); continue
        ex = [sent(p[i], p[0]) + [p[i+1]] for i in range(3, len(p), 2)]
        G.append([lv, cat, p[0], p[1], p[2], ex])
# --- Mẹo nhớ và câu ví dụ HSK 3: cùng thứ tự với danh sách từ
ex = [l.split('|') for f in ('hsk3-a.txt', 'hsk3-b.txt') for l in (R/'content'/f).read_text().strip().split('\n')]
want = list(levels['3'])
if [x[0] for x in ex] != [s for s, _ in want]: errs.append('content/hsk3-*.txt không khớp danh sách từ HSK 3')
out = []
for x, (s, p) in zip(ex, want):
    if len(x) != 4 or not all(x): errs.append('sai số cột: ' + '|'.join(x)); continue
    if s not in [han(re.sub(r'\{.+?\}', '', t)) for t in x[2].split(' ')]: errs.append(f'câu không chứa từ {s}: {x[2]}')
    zh, py = sent(x[2], s, (s, p))
    said = next((b for a, b in zip(zh.split(' '), py.split(' ')) if han(a) == s), p)  # 一, 不 đổi thanh khi nói
    out.append('|'.join([s, p, x[1] + (f' Khi nói đọc là {said}.' if said != p else ''), zh, py, x[3]]))
(R/'js/examples-hsk3.js').write_text('// Tệp do scripts/build-data.py tạo từ content/hsk3-*.txt. Sửa ở đó rồi chạy lại.\n// Mỗi dòng: chữ|pinyin|mẹo nhớ|câu|pinyin câu|dịch\nHSK_EX[3] = `\n' + '\n'.join(out) + '\n`;\n')
# --- Từ giới trẻ (cấp 8 trong web) và đoạn chat
topics, rw, ex, seen = [], [], [], set()
for l in (R/'content/slang.txt').read_text().strip().split('\n'):
    if l.startswith('# '): topics.append([l[2:], 0]); continue
    x = l.split('|')
    if len(x) != 6 or not all(x): errs.append('sai số cột: ' + l); continue
    h, raw, m, tip, zh, vi = x; p = join(raw)
    if h in seen: errs.append('từ giới trẻ trùng: ' + h)
    if len(raw.split()) not in (len(h), len(h) - h.count('儿')): errs.append(f'pinyin lệch số chữ: {h} {raw}')
    miss = [c for c in h if c not in hv]
    if miss: errs.append(f'thiếu Hán Việt {h}: {miss}')
    seen.add(h); topics[-1][1] += 1; pin.setdefault(h, p); ex.append((h, p, tip, zh, vi))
    rw.append('|'.join([h, p, hanviet(h, raw), m, '']))
out = []
for h, p, tip, zh, vi in ex:
    if h not in [han(re.sub(r'\{.+?\}', '', t)) for t in zh.split(' ')]: errs.append(f'câu không chứa từ {h}: {zh}')
    out.append('|'.join([h, p, tip, *sent(zh, h, (h, p)), vi]))
CH = []
for l in (R/'content/chats.txt').read_text().strip().split('\n'):
    if l.startswith('== '): t, vi, e, about = l[3:].split('|'); CH.append(dict(t=t, vi=vi, e=e, about=about, lines=[], ask=[])); continue
    if l.startswith('?') and '|' in l: CH[-1]['ask'] = re.split(r'\|', l[1:]); continue
    who, zh, vi = l.split('|'); CH[-1]['lines'].append([who, *sent(zh, CH[-1]['t']), vi])
(R/'js/data-slang.js').write_text('// Tệp do scripts/build-data.py tạo từ content/slang.txt và content/chats.txt. Sửa ở đó rồi chạy lại.\nHSK_RAW[8] = `\n' + '\n'.join(rw) + '\n`;\nHSK_EX[8] = `\n' + '\n'.join(out) + '\n`;\n// [chủ đề, số từ]\nconst SLANG_TOPICS = ' + json.dumps(topics, ensure_ascii=False) + ';\n// Mỗi tin nhắn: [người nói, câu, pinyin, dịch]\nconst CHATS = [\n' + ',\n'.join(json.dumps(c, ensure_ascii=False, separators=(',', ':')) for c in CH) + '\n];\n')
print('Từ giới trẻ', len(rw), 'từ,', len(CH), 'đoạn chat')
k = Counter((g[0], g[2]) for g in G); errs += [f'trùng: {x}' for x, n in k.items() if n > 1]
SY = {}
for l in ['1','2','3','4','5','6','7-9']:
    o = []
    for x in json.loads((D/f'g{l}.json').read_text()):
        o.append([x['类别名称'] or x['类别'], re.sub(r'\s+', ' ', x['细目'].strip()), re.sub(r'\s+', '', x['语法内容'].strip())])
    SY[l[0]] = o
# Nghĩa HSK 3 viết lại cho dễ hiểu
VI3 = {'把': 'đem, lấy (đưa đồ vật lên trước hành động); cái, chiếc (đếm ghế, ô)', '受': 'nhận, được, chịu', '越': 'càng', '子': 'con; chữ cuối của tên đồ vật: 桌子, 箱子', '牛': 'con bò, con trâu', '节': 'ngày lễ; tiết học', '附近': 'gần đây, quanh đây', '毛': 'lông; hào (1/10 tệ)', '封': 'lá, bức (đếm thư); dán kín', '瘦': 'gầy', '角': 'góc; sừng; hào (1/10 tệ)', '感冒': 'bị cảm', '员': 'người làm một việc: 服务员, 运动员', '刻': 'mười lăm phút; khắc', '字典': 'từ điển chữ Hán', '得分': 'ghi điểm', '矮': 'thấp, lùn', '生气': 'tức giận, bực', '行': 'được, ổn, đồng ý', '点': 'giờ; gọi món', '挺': 'khá, khá là', '老': 'già; đặt trước họ để gọi thân mật: 老王', '声': 'tiếng, âm thanh', '过节': 'ăn mừng ngày lễ'}
p = R/'js/data-hsk3.js'; rows = p.read_text().split('\n')
for i, l in enumerate(rows):
    c = l.split('|')
    if len(c) == 5 and c[0] in VI3: c[3] = VI3[c[0]]; rows[i] = '|'.join(c)
p.write_text('\n'.join(rows))

js = '// Tệp do scripts/build-data.py tạo từ content/grammar-*.txt. Sửa ở đó rồi chạy lại.\n// [cấp, nhóm, cấu trúc, nghĩa ngắn, giải thích, [[câu, pinyin, dịch], …]]\nconst GRAMMAR = [\n' + ',\n'.join(json.dumps(g, ensure_ascii=False, separators=(',', ':')) for g in G) + '\n];\n// Danh mục ngữ pháp gốc của đại cương 11/2025: [loại, mục, nội dung]\nconst SYLLABUS = ' + json.dumps(SY, ensure_ascii=False, separators=(',', ':')) + ';\n'
(R/'js/grammar.js').write_text(js)
print('Ngữ pháp', Counter(g[0] for g in G), 'đa âm:', dict(used))
print('Đại cương gốc', {a: len(b) for a, b in SY.items()})
print('\n'.join(errs[:80]) or 'Không có lỗi', len(errs))
sys.exit(bool(errs))

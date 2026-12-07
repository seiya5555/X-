#!/usr/bin/env python3
"""script.md → chunks.json(TTS用)。使い方: make_chunks.py out/v003/script.md out/v003/chunks.json [分割語=正解は]
 ##見出し/◆/※の行は読み上げない。算用数字は漢数字に変換(読み間違い防止)。
 チャンク: 1+2節をまとめ、3節は分割語の段落で2つに分ける(間を入れるため)。以降は節ごと。"""
import re, json, sys
D = "〇一二三四五六七八九"
def kint(n):
    if n == 0: return "〇"
    o = ""
    if n >= 100: h = n // 100; o += ("" if h == 1 else D[h]) + "百"; n %= 100
    if n >= 10: t = n // 10; o += ("" if t == 1 else D[t]) + "十"; n %= 10
    return o + (D[n] if n else "")
def conv(s):
    s = re.sub(r'(\d{4})(?=年)', lambda m: ''.join(D[int(c)] for c in m.group(1)), s)
    s = re.sub(r'(\d+)\.(\d+)', lambda m: kint(int(m.group(1))) + '・' + ''.join(D[int(c)] for c in m.group(2)), s)
    s = re.sub(r'(\d+)', lambda m: kint(int(m.group(1))), s)
    return s.replace('3分の1', '三分の一')
src, dst = sys.argv[1], sys.argv[2]; split = sys.argv[3] if len(sys.argv) > 3 else "正解は"
paras = []; cur = None
for l in open(src).read().split('\n'):
    if l.startswith('## '): cur = l[3:].strip(); continue
    if cur and l.strip() and not l.startswith(('◆', '※')): paras.append((cur[:2].strip('.'), conv(l.strip())))
num = lambda *ks: [p for k, p in paras if k in ks]
s3 = num('3'); k = next(i for i, p in enumerate(s3) if p.startswith(split))
groups = [num('1', '2'), s3[:k], s3[k:]] + [num(str(i)) for i in range(4, 8)]
ch = [{"id": f"c{i+1:02d}", "text": ''.join(g), "n": len(''.join(g))} for i, g in enumerate(groups)]
json.dump({"paras": [{"sec": k, "text": p} for k, p in paras], "chunks": ch}, open(dst, "w"), ensure_ascii=False, indent=1)
print([(c["id"], c["n"]) for c in ch], sum(c["n"] for c in ch))

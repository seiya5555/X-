#!/usr/bin/env python3
"""scenes.src.json + chunks.json + 各チャンク音声長 → scenes.json(dur付き)。
使い方: build_scenes.py <video_dir> <wav_dir> [gap=0.35] [c02=2.0 ...](チャンク別の無音上書き)
 scenes.src.json の各シーン: c=チャンクID, e=ナレーション終端の文字列(省略=残り全部)。字幕(sub)は chunks.json の本文から切り出す。
 シーンの長さ=チャンク音声長を sub の文字数比で配分。チャンク間の無音(gap)は直前チャンクの最後のシーンに加算。"""
import json, subprocess, sys, pathlib
vd, wd = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); gap = float(sys.argv[3]) if len(sys.argv) > 3 else 0.35; gaps = {a.split("=")[0]: float(a.split("=")[1]) for a in sys.argv[4:]}
chunks = {c["id"]: c for c in json.load(open(vd / "chunks.json"))["chunks"]}
src = json.load(open(vd / "scenes.src.json"))
dur = lambda f: float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]).decode())
order = list(chunks); out = []; t = 0.0; warn = []
for ci, cid in enumerate(order):
    sc = [s for s in src if s["c"] == cid]; text = chunks[cid]["text"]; cd = dur(wd / f"{cid}.wav"); pos = 0; subs = []
    for i, s in enumerate(sc):
        if "e" in s and i < len(sc) - 1:
            k = text.find(s["e"], pos)
            if k < 0: sys.exit(f"{cid}: marker not found: {s['e']}")
            end = k + len(s["e"])
        else: end = len(text)
        subs.append(text[pos:end]); pos = end
    if pos != len(text) or "".join(subs) != text: sys.exit(f"{cid}: split mismatch")
    tot = sum(len(x) for x in subs)
    last = ci == len(order) - 1
    for s, sub in zip(sc, subs):
        d = cd * len(sub) / tot
        o = {k: v for k, v in s.items() if k not in ("c", "e")}; o["sub"] = sub.strip(); o["dur"] = d; out.append(o)
        if len(sub) > 62: warn.append((cid, len(sub), sub))
        if len(o["text"]) > 15: warn.append((cid, "text", o["text"]))
    if not last: out[-1]["dur"] += gaps.get(cid, gap)
# フレーム境界に丸める(累積で丸めて誤差をためない)
FPS = 30; acc = 0.0; prev = 0
for o in out:
    acc += o["dur"]; f = round(acc * FPS); o["dur"] = (f - prev) / FPS; prev = f
json.dump(out, open(vd / "scenes.json", "w"), ensure_ascii=False, indent=0)
print(len(out), "scenes, total", round(prev / FPS, 2), "s"); [print("WARN", w) for w in warn]

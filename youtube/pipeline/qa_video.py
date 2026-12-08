#!/usr/bin/env python3
"""動画の自動品質検査。使い方: qa_video.py video.mp4 [scenes.json]
検査: 尺、解像度、音声有無、音量(-14±1.5 LUFS)、シーン定義(1画面の文字数・字幕の長さ・強調語の存在)"""
import json, re, subprocess, sys
def sh(c): return subprocess.run(c, capture_output=True, text=True)
def main():
    v = sys.argv[1]; res = []
    p = json.loads(sh(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", v]).stdout)
    vs = next(s for s in p["streams"] if s["codec_type"] == "video"); aud = [s for s in p["streams"] if s["codec_type"] == "audio"]
    dur = float(p["format"]["duration"])
    res.append(("解像度1920x1080", (vs["width"], vs["height"]) == (1920, 1080), f'{vs["width"]}x{vs["height"]}'))
    res.append(("尺8分以上(ミッドロール可)", dur >= 480, f"{dur:.0f}秒"))
    res.append(("音声あり", bool(aud), str(len(aud))))
    if aud:
        o = sh(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-af", "ebur128", "-f", "null", "-"]).stderr
        m = re.findall(r"I:\s+(-?\d+\.\d+) LUFS", o); lufs = float(m[-1]) if m else None
        res.append(("音量 -14±1.5 LUFS", lufs is not None and abs(lufs + 14) <= 1.5, f"{lufs} LUFS"))
    if len(sys.argv) > 2:
        sc = json.load(open(sys.argv[2]))
        res.append(("画面の文字 24字以内", all(len(s["text"]) <= 24 for s in sc), str([len(s["text"]) for s in sc if len(s["text"]) > 24])))
        res.append(("字幕 60字以内", all(len(s["sub"]) <= 60 for s in sc), str([len(s["sub"]) for s in sc if len(s["sub"]) > 60])))
        res.append(("強調語が文中にある", all((not s.get("hl")) or s["hl"] in s["text"] for s in sc), ""))
        res.append(("シーン合計尺と動画尺が±1秒", abs(sum(s["dur"] for s in sc) - dur) <= 1, f'{sum(s["dur"] for s in sc):.1f}s vs {dur:.1f}s'))
    bad = 0
    for n, ok, d in res: print(("PASS " if ok else "FAIL ") + n + (f"  [{d}]" if d else "")); bad += (not ok)
    sys.exit(1 if bad else 0)
main()

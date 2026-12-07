"""100世帯の棒人間を所得順に並べ、年金100%世帯を色分けする試作(10秒)。出力: youtube/out/test/stick100.mp4"""
import subprocess, sys, os
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
OUT = sys.argv[1] if len(sys.argv) > 1 else "youtube/out/test"
os.makedirs(OUT, exist_ok=True)
fp = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
fm.fontManager.addfont(fp)
plt.rcParams["font.family"] = fm.FontProperties(fname=fp).get_name()
FPS, SEC = 15, 10
def fig(n_hi, title):
    f, ax = plt.subplots(figsize=(12.8, 7.2), dpi=100)
    ax.set_xlim(0, 20); ax.set_ylim(0, 7.2); ax.axis("off")
    ax.text(10, 6.6, title, ha="center", fontsize=26)
    for i in range(100):
        x, y = 1 + (i % 20) * 0.95, 5.2 - (i // 20) * 1.0
        c = "#d9534f" if i < n_hi else "#999999"
        ax.add_patch(plt.Circle((x, y + .14), .1, fill=False, color=c, lw=1.8))
        ax.plot([x, x], [y + .04, y - .24], color=c, lw=1.8)            # 胴
        ax.plot([x - .14, x, x + .14], [y - .12, y - .02, y - .12], color=c, lw=1.8)  # 腕
        ax.plot([x - .11, x, x + .11], [y - .5, y - .24, y - .5], color=c, lw=1.8)    # 脚
    ax.text(10, 0.3, "赤=年金だけで暮らす世帯(試作・数値は仮)", ha="center", fontsize=16)
    return f
frames = FPS * SEC
for k in range(frames):
    n = min(42, int(42 * k / (frames * 0.7)))
    f = fig(n, "100世帯を並べると…")
    f.savefig(f"{OUT}/f{k:04d}.png"); plt.close(f)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", f"{OUT}/f%04d.png",
                "-pix_fmt", "yuv420p", f"{OUT}/stick100.mp4"], check=True)
for k in range(frames): os.remove(f"{OUT}/f{k:04d}.png")
print("ok")

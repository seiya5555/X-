"""サムネイル試作: 固定キャラ(コイン頭の黒シルエット)+暗色背景+問い文+強調1語。出力 youtube/out/test/thumb_*.png (1280x720)"""
import os, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.patches import Circle, Ellipse, Rectangle, Polygon
fp = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
fm.fontManager.addfont(fp); FN = fm.FontProperties(fname=fp).get_name()
plt.rcParams["font.family"] = FN
os.makedirs("youtube/out/test", exist_ok=True)
GOLD, GOLD2, INK = "#ffcf33", "#e0a100", "#0a0a0f"

def mascot(ax, x, y, s, mood):
    """x,y=首の位置。s=大きさ。mood: wonder/smug/shock"""
    rim = "#ffffff"
    def lim(xs, ys, w):  # 白縁+黒本体の太線(暗背景で映える)
        ax.plot(xs, ys, color=rim, lw=w+5, solid_capstyle="round", zorder=2)
        ax.plot(xs, ys, color=INK, lw=w, solid_capstyle="round", zorder=3)
    lim([x, x], [y, y-2.4*s], 26*s)                                 # 胴
    arm = {"wonder": ([x-.1*s, x-1.2*s, x-.9*s], [y-.6*s, y-1.3*s, y+.55*s]),  # 手を顎へ
           "smug": ([x, x-1.5*s], [y-.7*s, y-1.9*s]),
           "shock": ([x, x-1.6*s, x-1.9*s], [y-.7*s, y+.1*s, y+1.1*s])}[mood]
    lim(*arm, 15*s)
    lim([x, x+1.5*s], [y-.7*s, y-1.9*s], 15*s) if mood != "shock" else lim([x, x+1.6*s, x+1.9*s], [y-.7*s, y+.1*s, y+1.1*s], 15*s)
    lim([x-.2*s, x-.9*s], [y-2.3*s, y-4.0*s], 17*s); lim([x+.2*s, x+.9*s], [y-2.3*s, y-4.0*s], 17*s)
    hy = y + 1.25*s
    ax.add_patch(Circle((x, hy), 1.35*s, fc=GOLD, ec=rim, lw=5, zorder=4))
    ax.add_patch(Circle((x, hy), 1.1*s, fc="none", ec=GOLD2, lw=3.5, zorder=5))
    for dx in (-.45, .45):
        ax.add_patch(Ellipse((x+dx*s, hy+.15*s), .55*s, .75*s if mood != "smug" else .4*s, fc="white", ec=INK, lw=3, zorder=6))
        px = {"wonder": 0, "smug": .08, "shock": 0}[mood]
        ax.add_patch(Circle((x+(dx+px)*s, hy+.12*s), .13*s if mood != "shock" else .07*s, fc=INK, zorder=7))
    ba = {"wonder": (.18, -.18), "smug": (-.1, .1), "shock": (.3, -.3)}[mood]   # 眉の傾き
    for dx, k in ((-.45, ba[0]), (.45, ba[1])):
        ax.plot([x+(dx-.3)*s, x+(dx+.3)*s], [hy+.62*s-k*s, hy+.62*s+k*s], color=INK, lw=7*s, solid_capstyle="round", zorder=7)
    mx = {"wonder": ([x-.3*s, x+.3*s], [hy-.5*s, hy-.45*s]), "smug": ([x-.45*s, x, x+.45*s], [hy-.35*s, hy-.6*s, hy-.3*s]), "shock": None}[mood]
    if mx: ax.plot(*mx, color=INK, lw=6*s, solid_capstyle="round", zorder=7)
    else: ax.add_patch(Ellipse((x, hy-.55*s), .5*s, .7*s, fc=INK, zorder=7))
    if mood == "wonder": ax.text(x-1.9*s, hy+.9*s, "?", fontsize=60*s, color="#ff4f4f", fontweight="bold", ha="center", zorder=8)
    if mood == "shock": ax.text(x-2.6*s, hy+.7*s, "!!", fontsize=52*s, color="#ff4f4f", fontweight="bold", ha="center", zorder=8)

def thumb(name, line1, line2, hl, mood, bars, accent="#ff3b3b", figs=None):
    f, ax = plt.subplots(figsize=(12.8, 7.2), dpi=100)
    ax.set_xlim(0, 16); ax.set_ylim(0, 9); ax.axis("off"); f.subplots_adjust(0, 0, 1, 1)
    g = np.linspace(0, 1, 256).reshape(-1, 1); ax.imshow(g, extent=[0, 16, 0, 9], cmap=plt.matplotlib.colors.LinearSegmentedColormap.from_list("b", ["#05060d", "#161a3a"]), aspect="auto", zorder=0)
    xs = np.linspace(.4, 9.6, len(bars))
    for xx, h in zip(xs, bars):
        ax.add_patch(Rectangle((xx-.3, 0), .6, h, fc="#3a4496", ec="none", alpha=.8, zorder=1))
    if figs:
        for xx, hh, cc in figs:  # 色分けピクトグラム(凡例を兼ねる)
            ax.add_patch(Circle((xx, 1.9), .22, fc=cc, ec="none", zorder=2)); ax.add_patch(Polygon([[xx-.3, 1.6], [xx+.3, 1.6], [xx+.22, .5], [xx-.22, .5]], fc=cc, ec="none", zorder=2))
    mascot(ax, 13.2, 4.7, 1.15, mood)
    def stroke(txt, x, y, fs, col):
        t = ax.text(x, y, txt, fontsize=fs, color=col, fontweight="bold", ha="left", va="center", zorder=9)
        import matplotlib.patheffects as pe
        t.set_path_effects([pe.Stroke(linewidth=16, foreground="black"), pe.Stroke(linewidth=4, foreground=col), pe.Normal()])
    stroke(line1, .6, 7.0, 74, "white")
    # 2行目: 強調語を別色で
    pre, post = line2.split(hl)
    stroke(pre, .6, 4.4, 84, "white")
    r = f.canvas.get_renderer()
    t = ax.text(0, 0, pre, fontsize=84, fontweight="bold"); w = t.get_window_extent(r).width / 1280 * 16; t.remove()
    stroke(hl, .6 + w, 4.4, 96, accent)
    t = ax.text(0, 0, hl, fontsize=96, fontweight="bold"); w2 = t.get_window_extent(r).width / 1280 * 16; t.remove()
    stroke(post, .6 + w + w2, 4.4, 84, "white")
    f.savefig(f"youtube/out/test/thumb_{name}.png"); plt.close(f)

thumb("1", "なぜ人は", "貯金できない?", "貯金", "wonder", [1, 1.4, 2, 2.6, 3.3, 4.2, 5.3], figs=[(1.2, 1, "#35e0ff"), (2.0, 1, "#35e0ff"), (2.8, 1, "#ff4fd8"), (3.6, 1, "#ff4fd8")])
thumb("2", "誕生月で", "年収が変わる?", "年収", "shock", [3.2, 3.0, 3.1, 2.4, 2.3, 2.5, 3.0, 2.9, 2.8, 2.7, 2.9, 3.1])
thumb("3", "老後不安の", "正体は数字?", "正体", "smug", [4, 3.6, 3.4, 3.0, 2.5, 2.0, 1.4])
print("ok")

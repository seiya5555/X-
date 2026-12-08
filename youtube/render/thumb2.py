"""サムネ試作v2: 頭でかめ・手袋・ほっぺの愛嬌キャラ(コイン頭)+高彩度背景+極太3行以内。出力 youtube/out/test/t2_*.png"""
import os, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt, matplotlib.patheffects as pe
from matplotlib import font_manager as fm
from matplotlib.patches import Circle, Ellipse, Rectangle, Arc
fp = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
fm.fontManager.addfont(fp); plt.rcParams["font.family"] = fm.FontProperties(fname=fp).get_name()
os.makedirs("youtube/out/test", exist_ok=True)
INK, GOLD, GOLD_D, GOLD_L = "#14110a", "#ffcc2e", "#d08a00", "#fff3b0"

def limb(ax, xs, ys, w):
    ax.plot(xs, ys, color="white", lw=w+7, solid_capstyle="round", zorder=2)
    ax.plot(xs, ys, color=INK, lw=w, solid_capstyle="round", zorder=3)
def glove(ax, x, y, r):
    ax.add_patch(Circle((x, y), r, fc="white", ec=INK, lw=3, zorder=5))

def mascot(ax, x, y, s, mood):
    # 体は小さめ(頭が大きい=愛嬌)
    limb(ax, [x, x], [y, y-1.7*s], 30*s)
    limb(ax, [x-.1*s, x-.45*s], [y-1.8*s, y-3.0*s], 22*s); limb(ax, [x+.1*s, x+.45*s], [y-1.8*s, y-3.0*s], 22*s)
    L = {"wonder": ([x-.1*s, x-1.0*s, x-.75*s], [y-.4*s, y-1.0*s, y+.35*s]), "smug": ([x, x-1.2*s], [y-.4*s, y-1.4*s]), "shock": ([x, x-1.3*s, x-1.6*s], [y-.4*s, y+.4*s, y+1.3*s])}[mood]
    R = ([x, x+1.2*s], [y-.4*s, y-1.4*s]) if mood != "shock" else ([x, x+1.3*s, x+1.6*s], [y-.4*s, y+.4*s, y+1.3*s])
    if mood == "smug": R = ([x, x+1.3*s, x+1.0*s], [y-.4*s, y-.9*s, y+.1*s])  # 腰/ドヤ
    limb(ax, *L, 17*s); limb(ax, *R, 17*s); glove(ax, L[0][-1], L[1][-1], .38*s); glove(ax, R[0][-1], R[1][-1], .38*s)
    hy, hr = y+1.9*s, 2.0*s
    ax.add_patch(Circle((x+.07*s, hy-.07*s), hr, fc="black", alpha=.25, zorder=3))        # 影
    ax.add_patch(Circle((x, hy), hr, fc=GOLD_D, ec="white", lw=7, zorder=4))               # 縁
    ax.add_patch(Circle((x, hy), hr*.9, fc=GOLD, ec="none", zorder=5))
    ax.add_patch(Circle((x, hy), hr*.78, fc="none", ec=GOLD_D, lw=3, zorder=6))
    ax.add_patch(Arc((x, hy), hr*1.7, hr*1.7, theta1=105, theta2=165, color=GOLD_L, lw=9, zorder=6))  # ツヤ
    ex, ey = .6*s, hy+.2*s
    for sg in (-1, 1):
        ax.add_patch(Ellipse((x+sg*ex, ey), .85*s, 1.15*s if mood != "smug" else .7*s, fc="white", ec=INK, lw=4, zorder=7))
        off = {"wonder": (-.04*sg, .05), "smug": (.1, -.02), "shock": (0, 0)}[mood]
        ax.add_patch(Circle((x+sg*ex+off[0]*s, ey+off[1]*s), .26*s if mood != "shock" else .14*s, fc=INK, zorder=8))
        ax.add_patch(Circle((x+sg*ex+off[0]*s+.08*s, ey+off[1]*s+.1*s), .07*s, fc="white", zorder=9))
        ax.add_patch(Ellipse((x+sg*1.15*s, hy-.45*s), .55*s, .3*s, fc="#ff7a7a", alpha=.75, zorder=7))  # ほっぺ
    br = {"wonder": (.28, -.28), "smug": (-.15, .15), "shock": (.4, -.4)}[mood]
    for sg, k in ((-1, br[0]), (1, br[1])):
        ax.plot([x+sg*ex-.45*s, x+sg*ex+.45*s], [ey+.8*s-k*s, ey+.8*s+k*s], color=INK, lw=9*s, solid_capstyle="round", zorder=9)
    my = hy-.75*s
    if mood == "wonder": ax.plot([x-.35*s, x+.35*s], [my, my+.05*s], color=INK, lw=7*s, solid_capstyle="round", zorder=9)
    elif mood == "smug": ax.plot([x-.6*s, x, x+.6*s], [my+.1*s, my-.2*s, my+.15*s], color=INK, lw=7*s, solid_capstyle="round", zorder=9)
    else: ax.add_patch(Ellipse((x, my-.05*s), .7*s, .95*s, fc=INK, zorder=9))
    mark, col = {"wonder": ("?", "#ffe14d"), "smug": ("", ""), "shock": ("!!", "#ffe14d")}[mood]
    if mark:
        t = ax.text(x+(hr*1.05), hy+hr*.75, mark, fontsize=64*s, color=col, fontweight="bold", ha="center", va="center", zorder=10)
        t.set_path_effects([pe.Stroke(linewidth=12, foreground=INK), pe.Stroke(linewidth=3, foreground=col), pe.Normal()])

def txt(ax, s, x, y, fs, col):
    t = ax.text(x, y, s, fontsize=fs, color=col, ha="left", va="center", fontweight="bold", zorder=12)
    t.set_path_effects([pe.Stroke(linewidth=fs*.28, foreground=INK), pe.Stroke(linewidth=fs*.07, foreground=col), pe.Normal()])
    return t

def make(name, hook, l1, l2, hl, mood, c1, c2, accent="#ffe14d"):
    f, ax = plt.subplots(figsize=(12.8, 7.2), dpi=100); f.subplots_adjust(0, 0, 1, 1)
    ax.set_xlim(0, 16); ax.set_ylim(0, 9); ax.axis("off")
    cm = matplotlib.colors.LinearSegmentedColormap.from_list("g", [c1, c2])
    ax.imshow(np.linspace(0, 1, 256).reshape(-1, 1), extent=[0, 16, 0, 9], cmap=cm, aspect="auto", zorder=0)
    ax.add_patch(Circle((13.5, 4.9), 4.2, fc="white", alpha=.13, zorder=1))               # 後光
    mascot(ax, 13.5, 3.7, 0.95, mood)
    r = f.canvas.get_renderer()
    txt(ax, hook, .6, 7.9, 50, accent)
    for i, line in enumerate((l1, l2)):
        y = 6.1 - i*2.2
        if hl in line:
            a, b = line.split(hl, 1)
            t = txt(ax, a, .6, y, 76, "white"); w = t.get_window_extent(r).width/1280*16 if a else 0
            t2 = txt(ax, hl, .6+w, y, 88, accent); w2 = t2.get_window_extent(r).width/1280*16
            txt(ax, b, .6+w+w2, y, 76, "white")
        else: txt(ax, line, .6, y, 76, "white")
    f.savefig(f"youtube/out/test/t2_{name}.png"); plt.close(f)

make("1", "実は…", "貯金できない人の", "本当の理由は?", "理由", "wonder", "#0b3fd1", "#06133f")
make("2", "意外!", "誕生月で", "年収が変わる?", "年収", "shock", "#c4161c", "#3a0508")
make("3", "知らないと損", "老後不安の", "正体は数字だった", "正体", "smug", "#0b8a4a", "#04241a")
make("4", "ホントかな?", "セールで買う", "本当の理由は?", "理由", "wonder", "#6a1fc9", "#1a0a3d")
print("ok")

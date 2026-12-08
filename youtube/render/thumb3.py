"""サムネ試作v3: 安定して伸びるチャンネルの構成要因(白地・黒シルエット・上に2行・強調1語だけ赤・題を表す小道具・3色)を採用。
キャラは自前(体=黒シルエット、頭=金コイン)。出力 youtube/out/test/t3_*.png"""
import os, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt, matplotlib.patheffects as pe
from matplotlib import font_manager as fm
from matplotlib.patches import Circle, Rectangle, Ellipse, Polygon
fp = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
fm.fontManager.addfont(fp); plt.rcParams["font.family"] = fm.FontProperties(fname=fp).get_name()
os.makedirs("youtube/out/test", exist_ok=True)
BK, RED, GOLD, GOLD_D = "#111111", "#d3202b", "#ffc928", "#c98600"

def line(ax, y, parts, size):
    """parts=[(text,color)] を中央揃えで1行に描く(文字幅は描画後に測る)"""
    r = ax.figure.canvas.get_renderer(); ts = []
    for t, c in parts:
        ts.append(ax.text(0, y, t, color=c, fontsize=size, va="center", ha="left", path_effects=[pe.withStroke(linewidth=size*.075, foreground=c)]))
    ws = [t.get_window_extent(r).width for t in ts]
    inv = ax.transData.inverted(); total = sum(ws)
    x = 8 - (inv.transform((total, 0))[0] - inv.transform((0, 0))[0]) / 2
    for t, w in zip(ts, ws):
        t.set_x(x); x += inv.transform((w, 0))[0] - inv.transform((0, 0))[0]

def limb(ax, xs, ys, w): ax.plot(xs, ys, color=BK, lw=w, solid_capstyle="round", zorder=3)

def hero(ax, x, y, s=1.0, pose="think"):
    # 黒シルエットの体+金コイン頭(顔は目だけ)
    ax.add_patch(Ellipse((x, y-.4*s), 3.4*s, 2.6*s, fc=BK, ec="none", zorder=3))          # 肩〜胴
    hy, hr = y+1.25*s, 1.05*s
    ax.add_patch(Circle((x, hy), hr, fc=GOLD, ec=BK, lw=4, zorder=4))
    ax.add_patch(Circle((x, hy), hr*.78, fc="none", ec=GOLD_D, lw=2, zorder=5))
    ax.text(x, hy-.03*s, "¥", color=GOLD_D, fontsize=30*s, fontweight="bold", ha="center", va="center", zorder=5, alpha=.55)
    for dx in (-.34, .34):
        ax.add_patch(Circle((x+dx*s, hy+.12*s), .17*s, fc="white", ec=BK, lw=2, zorder=6))
        ax.add_patch(Circle((x+dx*s+(.03 if pose!="think" else -.03)*s, hy+.12*s), .08*s, fc=BK, zorder=7))
    if pose == "think": limb(ax, [x+.4*s, x+.9*s, x+.55*s], [y-.1*s, y+.5*s, y+1.0*s], 14*s)
    if pose == "shock":
        limb(ax, [x-1.1*s, x-1.9*s], [y-.3*s, y+.9*s], 14*s); limb(ax, [x+1.1*s, x+1.9*s], [y-.3*s, y+.9*s], 14*s)
        for a, b in [(-1.9, 1.5), (1.9, 1.5)]: ax.plot([x+a*s*1.2, x+a*s*1.35], [y+b*s, y+b*s+.5*s], color=BK, lw=4*s)

def prop_books(ax, x, y, w=3.4, n=4):
    for i in range(n):
        ax.add_patch(Rectangle((x-w/2+(.2 if i%2 else 0), y+i*.55), w, .5, fc="white", ec=BK, lw=3, zorder=2))
def prop_desk(ax, y=1.0): ax.add_patch(Rectangle((0, 0), 16, y, fc=BK, ec="none", zorder=1))
def prop_coins(ax, x, y, n=5):
    for i in range(n): ax.add_patch(Ellipse((x, y+i*.36), 2.2, .7, fc=GOLD, ec=BK, lw=2.5, zorder=2))
def prop_piggy(ax, x, y):
    ax.add_patch(Ellipse((x, y), 3.4, 2.4, fc="white", ec=BK, lw=3, zorder=2))
    ax.add_patch(Polygon([[x-.8, y+1.05], [x-.5, y+1.7], [x-.1, y+1.15]], fc="white", ec=BK, lw=3, zorder=2))
    ax.add_patch(Rectangle((x-.5, y+1.1), 1.0, .1, fc=BK, zorder=3))
def prop_cal(ax, x, y):
    ax.add_patch(Rectangle((x-1.5, y), 3.0, 2.6, fc="white", ec=BK, lw=3, zorder=2))
    ax.add_patch(Rectangle((x-1.5, y+1.9), 3.0, .7, fc=RED, ec=BK, lw=3, zorder=3))
    ax.text(x, y+.95, "4月", color=BK, fontsize=44, fontweight="bold", ha="center", va="center", zorder=4)
def prop_tag(ax, x, y):
    ax.add_patch(Polygon([[x-1.9, y], [x+1.0, y], [x+1.9, y+1.0], [x+1.0, y+2.0], [x-1.9, y+2.0]], fc="white", ec=BK, lw=3, zorder=2))
    ax.text(x-.3, y+1.0, "50%", color=RED, fontsize=40, fontweight="bold", ha="center", va="center", zorder=3)

def make(name, l1, l2, scene):
    fig = plt.figure(figsize=(16, 9), dpi=80); ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 16); ax.set_ylim(0, 9); ax.axis("off")
    ax.add_patch(Rectangle((0, 0), 16, 9, fc="white", ec="none", zorder=0))
    line(ax, 7.95, l1, 80); line(ax, 6.4, l2, 92)
    scene(ax)
    fig.savefig(f"youtube/out/test/{name}.png", facecolor="white"); plt.close(fig)

def s1(ax): prop_desk(ax); prop_piggy(ax, 12.6, 1.5); hero(ax, 7.6, 1.9, 1.55, "think"); prop_coins(ax, 2.9, 1.1, 6)
def s2(ax): prop_desk(ax); prop_cal(ax, 12.4, 1.2); hero(ax, 7.2, 1.9, 1.55, "shock"); prop_books(ax, 2.6, 1.0, 3.4, 4)
def s3(ax): prop_desk(ax); hero(ax, 8.4, 1.9, 1.55, "think"); prop_books(ax, 3.0, 1.0, 4.0, 6); prop_coins(ax, 13.0, 1.1, 5)
def s4(ax): prop_desk(ax); prop_tag(ax, 12.4, 1.4); hero(ax, 7.2, 1.9, 1.55, "shock")

if __name__ == "__main__":
    make("t3_1", [("お金が貯まらない人は",BK)], [("意志",RED),("ではなく",BK),("仕組み",BK)], s1)
    make("t3_2", [("誕生月で",BK)], [("年収",RED),("は変わるのか?",BK)], s2)
    make("t3_3", [("老後不安の",BK)], [("正体",RED),("は数字だった",BK)], s3)
    make("t3_4", [("セールで買う",BK)], [("本当の理由",RED),("は?",BK)], s4)
    from PIL import Image
    ims = [Image.open(f"youtube/out/test/t3_{i}.png").resize((640, 360)) for i in (1, 2, 3, 4)]
    sh = Image.new("RGB", (1290, 730), "#888"); [sh.paste(im, ((i%2)*650, (i//2)*370)) for i, im in enumerate(ims)]; sh.save("youtube/out/test/t3_all.png")

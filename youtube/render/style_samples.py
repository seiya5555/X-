"""スタイル見本3種(コイン頭の主人公)。出力: youtube/out/test/style_{A,B,C}.png"""
import os, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.patches import Circle, FancyBboxPatch
fp = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
fm.fontManager.addfont(fp); FN = fm.FontProperties(fname=fp).get_name()
os.makedirs("youtube/out/test", exist_ok=True)

def hero(ax, x, y, s, col, coin, ink, lw, glow=False, sweat=True):
    for g in ([(lw+6, .12), (lw+3, .2)] if glow else []):
        ax.plot([x,x],[y,y-1.1*s],color=col,lw=g[0],alpha=g[1])
    ax.plot([x,x],[y,y-1.1*s],color=col,lw=lw,solid_capstyle="round")
    ax.plot([x-.7*s,x,x+.7*s],[y-.9*s,y-.4*s,y-.9*s],color=col,lw=lw,solid_capstyle="round")
    ax.plot([x-.55*s,x,x+.55*s],[y-2.1*s,y-1.1*s,y-2.1*s],color=col,lw=lw,solid_capstyle="round")
    ax.add_patch(Circle((x,y+.75*s),.8*s,fc=coin,ec=ink,lw=lw+1,zorder=3))
    ax.add_patch(Circle((x,y+.75*s),.62*s,fc="none",ec=ink,lw=1.5,zorder=4))
    for dx in (-.25,.25): ax.add_patch(Circle((x+dx*s,y+.9*s),.07*s,fc=ink,zorder=5))
    ax.plot([x-.2*s,x,x+.2*s],[y+.45*s,y+.38*s,y+.45*s],color=ink,lw=2.5,zorder=5)  # 困り口
    ax.text(x,y+1.8*s,"¥",ha="center",va="center",fontsize=0,zorder=5)
    if sweat: ax.add_patch(Circle((x+.62*s,y+1.1*s),.09*s,fc="#4fc3f7",ec=ink,lw=1,zorder=6))

def bars(ax, x0, base, cols, ink, lw):
    for i,h in enumerate([2.0,1.4,0.7]):
        ax.add_patch(plt.Rectangle((x0+i*1.5,base),1.0,h*1.6,fc=cols[i],ec=ink,lw=lw))
    ax.text(x0+1.9,base-.5,"貯金できる人 / 迷う人 / 後回し",ha="center",fontsize=14,color=ink)

def frame(name, bg, ink, hero_col, coin, bar_cols, title_col, lw, glow=False, xkcd=False, shadow=None):
    ctx = plt.xkcd(scale=1.2, length=90, randomness=2) if xkcd else plt.rc_context()
    with ctx:
        plt.rcParams["font.family"] = FN
        f, ax = plt.subplots(figsize=(12.8,7.2), dpi=100, facecolor=bg)
        ax.set_facecolor(bg); ax.set_xlim(0,16); ax.set_ylim(0,9); ax.axis("off")
        t = ax.text(8,8.0,"なぜ人は、貯金できないのか",ha="center",fontsize=38,color=title_col,fontweight="bold")
        if shadow:
            ax.text(8.08,7.92,"なぜ人は、貯金できないのか",ha="center",fontsize=38,color=shadow,fontweight="bold",zorder=0)
        hero(ax,3.6,4.6,1.15,hero_col,coin,ink,lw,glow)
        ax.add_patch(FancyBboxPatch((5.3,5.9),4.2,1.2,boxstyle="round,pad=0.1",fc=bg,ec=ink,lw=lw))
        ax.text(7.4,6.5,"どうして…?",ha="center",va="center",fontsize=26,color=ink)
        bars(ax,10.2,2.2,bar_cols,ink,lw)
        ax.text(8,0.5,"出典: 総務省・行動経済学の研究(見本・数値は仮)",ha="center",fontsize=13,color=ink,alpha=.8)
        f.savefig(f"youtube/out/test/style_{name}.png"); plt.close(f)

frame("A","#fbf4e4","#2b2b2b","#2b2b2b","#f5c542",["#6aa84f","#f5c542","#d9534f"],"#2b2b2b",2.5,xkcd=True)
frame("B","#0b1026","#e8f7ff","#35e0ff","#ffd34d",["#35e0ff","#ff4fd8","#ffd34d"],"#35e0ff",3,glow=True)
frame("C","#ffd23f","#111111","#111111","#fff7d6",["#ff4f4f","#2f80ff","#1faa59"],"#111111",4.5,shadow="#ff4f4f")
print("ok")

import React from "react";

/** コインくん: 黒スーツ+白手袋+赤ネクタイ、頭はギザ縁の金コイン、頭頂に芽(貯める→育つ)。
 *  原点=頭の中心。lineColor を渡すと暗い背景用の白縁を付ける。 */
export type Mood = "idle" | "shock" | "think" | "smug" | "sad" | "idea" | "doubt" | "laugh" | "panic";
export type Pose = "stand" | "think" | "shock" | "point" | "open" | "chin";

const INK = "#0d0d0d", GOLD = "#ffc928", GOLD_D = "#c98600", GOLD_L = "#fff4b8", RED = "#d3202b", GREEN = "#37b26a", WHITE = "#ffffff";

const arm = (d: string, w: number, line?: string) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">{line && <path d={d} stroke={line} strokeWidth={w + 12}/>}<path d={d} stroke={INK} strokeWidth={w}/></g>
);
const Glove: React.FC<{x: number; y: number; r?: number; rot?: number; line?: string; fist?: boolean}> = ({x, y, r = 38, rot = 0, line, fist}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill={WHITE} stroke={line ?? INK} strokeWidth={line ? 6 : 7}/>
    {!fist && <path d={`M${-r * 0.1} ${-r * 0.9} L${-r * 0.1} ${-r * 0.2} M${r * 0.3} ${-r * 0.85} L${r * 0.3} ${-r * 0.2}`} stroke={INK} strokeWidth={4} strokeLinecap="round"/>}
    {fist && <path d={`M${-r * 0.5} ${-r * 0.1} H${r * 0.5}`} stroke={INK} strokeWidth={4} strokeLinecap="round"/>}
  </g>
);

const poses: Record<Pose, {l: string; r: string; lg: [number, number, number?]; rg: [number, number, number?]}> = {
  stand: {l: "M-100 170 Q-150 230 -128 330", r: "M100 170 Q150 230 128 330", lg: [-128, 345], rg: [128, 345]},
  think: {l: "M-100 170 Q-150 230 -128 330", r: "M100 175 Q190 200 120 160 L62 150", lg: [-128, 345], rg: [62, 150]},
  shock: {l: "M-100 170 L-210 90 L-236 -30", r: "M100 170 L210 90 L236 -30", lg: [-238, -44], rg: [238, -44]},
  point: {l: "M-100 170 Q-150 230 -128 330", r: "M100 170 L210 120 L300 70", rg: [318, 62, -20], lg: [-128, 345]},
  open: {l: "M-100 170 L-230 190 L-310 150", r: "M100 170 L230 190 L310 150", lg: [-326, 142], rg: [326, 142]},
  chin: {l: "M-100 175 Q-190 200 -120 160 L-46 150", r: "M100 175 Q190 200 120 160 L46 150", lg: [-46, 150], rg: [46, 150]},
};

export const Character: React.FC<{x?: number; y?: number; s?: number; mood?: Mood; pose?: Pose; full?: boolean; line?: string; frame?: number; sprout?: boolean}> =
({x = 0, y = 0, s = 1, mood = "idle", pose = "stand", full = false, line, frame = 0, sprout = true}) => {
  const P = poses[pose]; const blink = frame % 100 > 95; const bob = frame ? Math.sin(frame / 10) * 5 : 0;
  const eye = (dx: number) => {
    let rx = 25, ry = 28, px = 0, py = 0, pr = 10;
    if (mood === "shock") { ry = 34; pr = 7; } if (mood === "panic") { rx = 22; ry = 30; pr = 6; }
    if (mood === "think") { px = -5; py = -7; } if (mood === "doubt") { px = dx < 0 ? 8 : 8; py = -2; ry = dx > 0 ? 22 : 30; }
    if (mood === "smug") { ry = 22; py = 6; } if (mood === "sad") { py = 8; }
    if (mood === "laugh") return <path key={dx} d={`M${dx - 24} 6 Q${dx} -26 ${dx + 24} 6`} stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>;
    if (blink) return <path key={dx} d={`M${dx - 22} 0 H${dx + 22}`} stroke={INK} strokeWidth={6} strokeLinecap="round"/>;
    return (<g key={dx}><ellipse cx={dx} cy={0} rx={rx} ry={ry} fill={WHITE} stroke={INK} strokeWidth={5}/><circle cx={dx + px} cy={py} r={pr} fill={INK}/>
      {mood === "smug" && <path d={`M${dx - rx - 4} -4 H${dx + rx + 4}`} stroke={INK} strokeWidth={8} strokeLinecap="round"/>}</g>);
  };
  const brow = (d: string, k: string) => <path key={k} d={d} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none"/>;
  const brows: Record<Mood, string[]> = {
    idle: ["M-72 -50 L-22 -54", "M72 -50 L22 -54"], shock: ["M-72 -70 L-22 -80", "M72 -70 L22 -80"], think: ["M-72 -48 L-22 -40", "M72 -62 L22 -52"],
    smug: ["M-72 -46 L-22 -50", "M72 -52 L22 -46"], sad: ["M-72 -38 L-24 -56", "M72 -38 L24 -56"], idea: ["M-72 -62 L-22 -66", "M72 -62 L22 -66"],
    doubt: ["M-72 -46 L-22 -50", "M72 -76 L22 -62"], laugh: [], panic: ["M-72 -40 L-24 -64", "M72 -40 L24 -64"],
  };
  const mouth: Record<Mood, React.ReactNode> = {
    idle: <path d="M-24 52 Q0 74 24 52" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>,
    shock: <ellipse cx={0} cy={62} rx={16} ry={24} fill={INK}/>,
    think: <path d="M-18 60 H22" stroke={INK} strokeWidth={8} strokeLinecap="round"/>,
    smug: <path d="M-30 56 Q10 76 36 40" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>,
    sad: <path d="M-24 70 Q0 46 24 70" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>,
    idea: <path d="M-30 48 Q0 96 30 48 Z" fill={INK}/>,
    doubt: <path d="M-26 62 Q-8 50 6 62 T32 60" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>,
    laugh: <path d="M-34 44 Q0 104 34 44 Z" fill={INK}/>,
    panic: <path d="M-28 66 Q-14 52 0 66 T28 66" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none"/>,
  };
  const reeds = Array.from({length: 36}).map((_, i) => { const a = (i / 36) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 118} y1={Math.sin(a) * 118} x2={Math.cos(a) * 128} y2={Math.sin(a) * 128} stroke={INK} strokeWidth={7} strokeLinecap="round"/>; });
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {full && <>{arm("M-34 330 L-40 450", 40, line)}{arm("M34 330 L40 450", 40, line)}
        <ellipse cx={-52} cy={462} rx={52} ry={20} fill={INK} stroke={line ?? "none"} strokeWidth={line ? 5 : 0}/><ellipse cx={52} cy={462} rx={52} ry={20} fill={INK} stroke={line ?? "none"} strokeWidth={line ? 5 : 0}/></>}
      {/* 胴(スーツ) */}
      <path d="M-120 330 Q-130 160 -80 128 L80 128 Q130 160 120 330 Z" fill={INK} stroke={line ?? "none"} strokeWidth={line ? 7 : 0} strokeLinejoin="round"/>
      <path d="M-34 128 L0 196 L34 128 Z" fill={WHITE}/><path d="M-3 150 L3 150 L9 196 L0 262 L-9 196 Z" fill={RED}/>
      <path d="M-50 128 L-26 164 L-4 132 M50 128 L26 164 L4 132" stroke={WHITE} strokeWidth={5} fill="none" strokeLinejoin="round"/>
      {/* 腕と手袋 */}
      {arm(P.l, 44, line)}{arm(P.r, 44, line)}
      <Glove x={P.lg[0]} y={P.lg[1]} rot={P.lg[2]} line={line} fist={pose === "point" ? false : false}/><Glove x={P.rg[0]} y={P.rg[1]} rot={P.rg[2]} line={line}/>
      {/* コイン頭 */}
      {sprout && <g><path d="M0 -128 Q-4 -168 6 -186" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none"/><path d="M6 -186 Q-30 -196 -40 -170 Q-8 -164 6 -186Z" fill={GREEN} stroke={INK} strokeWidth={5}/><path d="M6 -186 Q40 -204 54 -176 Q22 -168 6 -186Z" fill={GREEN} stroke={INK} strokeWidth={5}/></g>}
      {line && <circle r={136} fill={line}/>}
      <circle r={128} fill={INK}/>{reeds}
      <circle r={116} fill={GOLD}/><circle r={96} fill="none" stroke={GOLD_D} strokeWidth={6}/><circle r={84} fill="none" stroke={GOLD_D} strokeWidth={2} opacity={0.5}/>
      <path d="M-84 -70 A108 108 0 0 1 -22 -108" stroke={GOLD_L} strokeWidth={12} strokeLinecap="round" fill="none"/>
      <g transform="translate(0 -4)">{[-44, 44].map(eye)}{(brows[mood]).map((d, i) => brow(d, String(i)))}{mouth[mood]}</g>
      {mood === "idea" && <g transform="translate(150 -140)"><circle r={34} fill={GOLD} stroke={INK} strokeWidth={6}/><path d="M-14 36 H14 M-10 46 H10" stroke={INK} strokeWidth={6} strokeLinecap="round"/><path d="M0 -50 V-68 M40 -34 L54 -46 M-40 -34 L-54 -46" stroke={INK} strokeWidth={7} strokeLinecap="round"/></g>}
      {(mood === "shock" || mood === "panic") && <g stroke={INK} strokeWidth={9} strokeLinecap="round"><path d="M-170 -80 L-146 -116"/><path d="M170 -80 L146 -116"/><path d="M-196 -30 L-164 -48"/><path d="M196 -30 L164 -48"/></g>}
      {mood === "panic" && <path d="M96 -70 Q108 -40 96 -34 Q84 -40 96 -70Z" fill="#6ec6ff" stroke={INK} strokeWidth={4}/>}
      {mood === "think" && <g fill={WHITE} stroke={INK} strokeWidth={5}><circle cx={150} cy={-130} r={12}/><circle cx={186} cy={-170} r={18}/></g>}
    </g>
  );
};

export const Sheet: React.FC = () => {
  const moods: Mood[] = ["idle", "shock", "think", "smug", "sad", "idea", "doubt", "laugh", "panic"];
  const poses2: Pose[] = ["stand", "think", "shock", "point", "open", "chin"];
  const names: Record<string, string> = {idle: "通常", shock: "驚き", think: "考える", smug: "ドヤ", sad: "困り", idea: "ひらめき", doubt: "疑う", laugh: "笑い", panic: "焦り"};
  return (<svg width={1920} height={1080}>
    <rect width={1920} height={560} fill="#fff"/><rect y={560} width={1920} height={520} fill="#2a3b37"/>
    {moods.map((m, i) => (<g key={m}><Character x={110 + i * 205} y={200} s={0.52} mood={m} pose="stand"/><text x={110 + i * 205} y={510} textAnchor="middle" fontSize={34} fontWeight={900} fill="#111" fontFamily="Noto Sans JP">{names[m]}</text></g>))}
    {poses2.map((p, i) => (<Character key={p} x={170 + i * 315} y={700} s={0.44} mood={["idle", "think", "shock", "smug", "laugh", "doubt"][i] as Mood} pose={p} full line="#f7f5ef"/>))}
  </svg>);
};

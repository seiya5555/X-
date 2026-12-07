import React from "react";
export const C = {bg: "#2c3a37", ink: "#111", white: "#f6f4ee", yellow: "#ffd23f", red: "#e0303a", gold: "#ffc928", goldD: "#c98600", mint: "#7fd1b9"};

/** コイン頭キャラ(黒シルエットの体)。pose: think | shock | point | idle */
export const Hero: React.FC<{x: number; y: number; s?: number; pose?: string}> = ({x, y, s = 1, pose = "idle"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={60} rx={120} ry={95} fill={C.ink} stroke={C.white} strokeWidth={6} />
    {pose === "shock" && (<><path d="M-90 40 L-150 -40" stroke={C.white} strokeWidth={34} strokeLinecap="round"/><path d="M90 40 L150 -40" stroke={C.white} strokeWidth={34} strokeLinecap="round"/></>)}
    {pose === "think" && <path d="M60 70 L110 20 L70 -30" stroke={C.white} strokeWidth={32} strokeLinecap="round" fill="none"/>}
    {pose === "point" && <path d="M90 50 L190 -10" stroke={C.white} strokeWidth={32} strokeLinecap="round"/>}
    <circle cx={0} cy={-70} r={88} fill={C.gold} stroke={C.ink} strokeWidth={6}/>
    <circle cx={0} cy={-70} r={68} fill="none" stroke={C.goldD} strokeWidth={4}/>
    <text x={0} y={-48} textAnchor="middle" fontSize={92} fontWeight={900} fill={C.goldD} opacity={0.45} fontFamily="Noto Sans JP">¥</text>
    {[-28, 28].map((dx) => (<g key={dx}><circle cx={dx} cy={-78} r={16} fill="#fff" stroke={C.ink} strokeWidth={3}/><circle cx={dx + (pose === "point" ? 4 : 0)} cy={-78} r={7} fill={C.ink}/></g>))}
  </g>
);

export const Books: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 4}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: n}).map((_, i) => (<rect key={i} x={i % 2 ? 14 : 0} y={-i * 44} width={230} height={38} rx={4} fill={C.white} stroke={C.ink} strokeWidth={4}/>))}
  </g>
);

export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string}> = ({x1, y1, x2, y2, color = C.white}) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d: number) => `${x2 - 28 * Math.cos(a + d)},${y2 - 28 * Math.sin(a + d)}`;
  return (<g stroke={color} strokeWidth={10} strokeLinecap="round" fill="none"><line x1={x1} y1={y1} x2={x2} y2={y2}/><polyline points={`${h(0.5)} ${x2},${y2} ${h(-0.5)}`}/></g>);
};

/** 横棒グラフ(items: label, value, highlight) */
export const Bars: React.FC<{x: number; y: number; items: {label: string; value: number; hl?: boolean}[]; max?: number; progress: number}> = ({x, y, items, max, progress}) => {
  const m = max ?? Math.max(...items.map((i) => i.value));
  return (<g transform={`translate(${x} ${y})`}>
    {items.map((it, i) => (<g key={i} transform={`translate(0 ${i * 90})`}>
      <text x={-20} y={44} textAnchor="end" fontSize={44} fontWeight={700} fill={C.white} fontFamily="Noto Sans JP">{it.label}</text>
      <rect x={0} y={0} width={Math.max(8, (it.value / m) * 760 * progress)} height={64} rx={8} fill={it.hl ? C.yellow : C.mint}/>
      <text x={Math.max(8, (it.value / m) * 760 * progress) + 18} y={46} fontSize={44} fontWeight={900} fill={it.hl ? C.yellow : C.white} fontFamily="Noto Sans JP">{Math.round(it.value * progress)}</text>
    </g>))}
  </g>);
};

export const Coins: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 5}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: n}).map((_, i) => (<ellipse key={i} cx={0} cy={-i * 26} rx={95} ry={28} fill={C.gold} stroke={C.ink} strokeWidth={4}/>))}</g>
);

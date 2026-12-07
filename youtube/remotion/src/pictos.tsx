import React from "react";
import {T} from "./theme";
export const C = T;

const limb = (d: string, w = 30) => (<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T.white} strokeWidth={w + 12}/><path d={d} stroke={T.ink} strokeWidth={w}/></g>);
export type Mood = "idle" | "shock" | "think" | "smug" | "sad" | "idea";

/** コイン頭キャラ。frame を渡すと上下ゆれ+まばたき */
export const Hero: React.FC<{x: number; y: number; s?: number; mood?: Mood; frame?: number}> = ({x, y, s = 1, mood = "idle", frame = 0}) => {
  const bob = Math.sin(frame / 9) * 6; const blink = frame % 96 > 91;
  const arms: Record<Mood, [string, string]> = {
    idle: ["M-70 70 Q-120 120 -100 190", "M70 70 Q120 120 100 190"],
    shock: ["M-70 70 L-150 10 L-170 -70", "M70 70 L150 10 L170 -70"],
    think: ["M-70 70 Q-120 120 -100 190", "M70 70 L110 100 L40 40"],
    smug: ["M-70 70 L-130 120 L-70 150", "M70 70 L130 120 L70 150"],
    sad: ["M-70 70 Q-100 130 -80 200", "M70 70 Q100 130 80 200"],
    idea: ["M-70 70 Q-120 120 -100 190", "M70 70 L140 20 L150 -40"],
  };
  const [la, ra] = arms[mood];
  const eyeY = -78 + (mood === "sad" ? 6 : 0);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <ellipse cx={0} cy={330} rx={120} ry={16} fill="#000" opacity={0.25}/>
      {limb("M-30 190 L-40 300", 34)}{limb("M30 190 L40 300", 34)}
      <ellipse cx={-40} cy={308} rx={42} ry={16} fill={T.ink} stroke={T.white} strokeWidth={5}/><ellipse cx={40} cy={308} rx={42} ry={16} fill={T.ink} stroke={T.white} strokeWidth={5}/>
      <path d="M-86 60 Q-90 20 -50 14 L50 14 Q90 20 86 60 L74 200 Q0 226 -74 200 Z" fill={T.ink} stroke={T.white} strokeWidth={7} strokeLinejoin="round"/>
      {limb(la, 28)}{limb(ra, 28)}
      <circle cx={0} cy={-70} r={96} fill={T.goldD} stroke={T.white} strokeWidth={8}/>
      <circle cx={0} cy={-72} r={88} fill={T.gold}/><circle cx={0} cy={-72} r={70} fill="none" stroke={T.goldD} strokeWidth={4} opacity={0.7}/>
      <path d="M-58 -118 A76 76 0 0 1 -6 -142" stroke="#fff6c4" strokeWidth={9} strokeLinecap="round" fill="none"/>
      <text x={0} y={-40} textAnchor="middle" fontSize={92} fontWeight={900} fill={T.goldD} opacity={0.35} fontFamily={T.font}>¥</text>
      {[-30, 30].map((dx) => (<g key={dx}>
        <ellipse cx={dx} cy={eyeY} rx={17} ry={blink ? 2 : 19} fill="#fff" stroke={T.ink} strokeWidth={3}/>
        {!blink && <circle cx={dx + (mood === "think" ? 6 : 0)} cy={eyeY + (mood === "think" ? -5 : 0)} r={8} fill={T.ink}/>}
      </g>))}
      {mood === "shock" && <ellipse cx={0} cy={-34} rx={13} ry={18} fill={T.ink}/>}
      {(mood === "idle" || mood === "idea") && <path d="M-18 -38 Q0 -22 18 -38" stroke={T.ink} strokeWidth={5} strokeLinecap="round" fill="none"/>}
      {mood === "smug" && <path d="M-22 -36 Q10 -22 26 -46" stroke={T.ink} strokeWidth={5} strokeLinecap="round" fill="none"/>}
      {mood === "sad" && <path d="M-18 -30 Q0 -46 18 -30" stroke={T.ink} strokeWidth={5} strokeLinecap="round" fill="none"/>}
      {mood === "think" && <path d="M-14 -34 L14 -34" stroke={T.ink} strokeWidth={5} strokeLinecap="round"/>}
      {(mood === "shock" || mood === "sad") && <path d="M-52 -112 L-18 -102 M52 -112 L18 -102" stroke={T.ink} strokeWidth={5} strokeLinecap="round"/>}
      {mood === "idea" && <g><circle cx={110} cy={-190} r={30} fill={T.yellow}/><path d="M96 -160 L124 -160 M100 -152 L120 -152" stroke={T.ink} strokeWidth={5}/></g>}
    </g>
  );
};

export const Books: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 4}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: n}).map((_, i) => (
    <g key={i} transform={`translate(${i % 2 ? 16 : 0} ${-i * 48})`}><rect width={260} height={42} rx={5} fill={[T.mint, T.white, T.yellow, T.dim][i % 4]} stroke={T.ink} strokeWidth={4}/><rect x={14} y={8} width={60} height={26} rx={3} fill={T.ink} opacity={0.18}/></g>))}</g>
);
export const Coins: React.FC<{x: number; y: number; n?: number}> = ({x, y, n = 5}) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: n}).map((_, i) => (<g key={i} transform={`translate(0 ${-i * 30})`}><ellipse rx={100} ry={30} cy={10} fill={T.goldD}/><ellipse rx={100} ry={30} fill={T.gold} stroke={T.ink} strokeWidth={4}/></g>))}</g>
);
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; color?: string; p?: number}> = ({x1, y1, x2, y2, color = T.white, p = 1}) => {
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p, a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d: number) => `${ex - 30 * Math.cos(a + d)},${ey - 30 * Math.sin(a + d)}`;
  return (<g stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none"><line x1={x1} y1={y1} x2={ex} y2={ey}/>{p > 0.9 && <polyline points={`${h(0.5)} ${ex},${ey} ${h(-0.5)}`}/>}</g>);
};
/** 小さな人型ピクト(100人グリッド用) */
export const Person: React.FC<{x: number; y: number; s?: number; color: string}> = ({x, y, s = 1, color}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}><circle cx={0} cy={-18} r={9}/><path d="M-11 -6 H11 Q14 -6 14 -2 V16 H-14 V-2 Q-14 -6 -11 -6Z"/><rect x={-11} y={16} width={8} height={14} rx={2}/><rect x={3} y={16} width={8} height={14} rx={2}/></g>
);

import React from "react";
import {T} from "./theme";
export const C = T;

const limb = (d: string, w = 30) => (<g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T.white} strokeWidth={w + 12}/><path d={d} stroke={T.ink} strokeWidth={w}/></g>);
import {Character, Mood as CMood, Pose} from "./Character";
export type Mood = CMood;
const POSE: Partial<Record<Mood, Pose>> = {think: "think", shock: "shock", idea: "point", laugh: "open", panic: "shock", doubt: "think"};

/** コイン頭キャラ(Character.tsx の全身版)。frame を渡すと上下ゆれ+まばたき */
export const Hero: React.FC<{x: number; y: number; s?: number; mood?: Mood; frame?: number}> = ({x, y, s = 1, mood = "idle", frame = 0}) => (
  <>
    <ellipse cx={x} cy={y + 309 * s} rx={130 * s} ry={16 * s} fill="#000" opacity={0.25}/>
    <Character x={x} y={y - 70 * s} s={0.82 * s} mood={mood} pose={POSE[mood] ?? "stand"} full line={T.white} frame={frame}/>
  </>
);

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

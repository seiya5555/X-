import React from "react";
import {AbsoluteFill} from "remotion";
import "@fontsource/noto-sans-jp/900.css";
import {Character, Mood, Pose} from "./Character";
const MAP: Record<TProps["pose"], [Mood, Pose]> = {think: ["think", "chin"], shock: ["shock", "shock"], smug: ["smug", "stand"], idea: ["idea", "point"]};

const INK = "#0d0d0d", RED = "#d3202b", GOLD = "#ffc928", GOLD_D = "#c98600", WHITE = "#ffffff";
export type TProps = {
  l1: [string, string?][]; l2: [string, string?][];   // [text, "r"=赤]
  pose: "think" | "shock" | "smug" | "idea";
  prop: "books" | "piggy" | "calendar" | "tag" | "laptop" | "house";
  size?: [number, number];
};

const Line: React.FC<{parts: [string, string?][]; size: number}> = ({parts, size}) => (
  <div style={{fontFamily: "Noto Sans JP", fontWeight: 900, fontSize: size, lineHeight: 1.12, textAlign: "center", color: INK, letterSpacing: -2, whiteSpace: "nowrap"}}>
    {parts.map(([t, c], i) => <span key={i} style={{color: c === "r" ? RED : INK, WebkitTextStroke: `${size * 0.035}px ${c === "r" ? RED : INK}`}}>{t}</span>)}
  </div>
);

const ol = (d: string, w: number) => <path d={d} stroke={INK} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none"/>;

const Props: React.FC<{prop: TProps["prop"]}> = ({prop}) => {
  const book = (x: number, y: number, w: number, h: number, fill = WHITE) => <rect x={x} y={y} width={w} height={h} rx={5} fill={fill} stroke={INK} strokeWidth={7}/>;
  if (prop === "books") return (<g>
    {[0, 1, 2, 3, 4].map((i) => book(60 + (i % 2) * 14, 580 - i * 56, 250, 50))}
    {[0, 1, 2].map((i) => book(980 + (i % 2) * 12, 580 - i * 56, 230, 50))}</g>);
  if (prop === "piggy") return (<g>
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><ellipse cx={170} cy={586 - i * 34} rx={110} ry={30} fill={GOLD_D} transform="translate(0 10)"/><ellipse cx={170} cy={586 - i * 34} rx={110} ry={30} fill={GOLD} stroke={INK} strokeWidth={6}/></g>)}
    <ellipse cx={1080} cy={520} rx={150} ry={100} fill={WHITE} stroke={INK} strokeWidth={8}/><path d="M1010 440 L1030 390 L1068 432" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round"/><rect x={1050} y={422} width={56} height={9} rx={4} fill={INK}/><circle cx={1190} cy={512} r={16} fill={INK}/><circle cx={1150} cy={490} r={9} fill={INK}/>
    <rect x={1000} y={600} width={26} height={26} fill={INK}/><rect x={1130} y={600} width={26} height={26} fill={INK}/></g>);
  if (prop === "calendar") return (<g>
    {[0, 1, 2, 3].map((i) => book(60 + (i % 2) * 12, 580 - i * 56, 250, 50))}
    <g transform="translate(940 330)"><rect width={260} height={230} rx={20} fill={WHITE} stroke={INK} strokeWidth={8}/><rect width={260} height={76} rx={20} fill={RED} stroke={INK} strokeWidth={8}/><text x={130} y={170} textAnchor="middle" fontSize={96} fontWeight={900} fill={INK} fontFamily="Noto Sans JP">4月</text></g></g>);
  if (prop === "tag") return (<g>
    {[0, 1, 2].map((i) => book(60 + (i % 2) * 12, 580 - i * 56, 250, 50))}
    <g transform="translate(930 340)"><path d="M0 40 Q0 0 40 0 H210 L290 110 L210 220 H40 Q0 220 0 180Z" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round"/><circle cx={44} cy={44} r={14} fill={INK}/><text x={140} y={150} textAnchor="middle" fontSize={92} fontWeight={900} fill={RED} fontFamily="Noto Sans JP">50%</text></g></g>);
  if (prop === "laptop") return (<g>
    {[0, 1, 2, 3].map((i) => book(60 + (i % 2) * 12, 580 - i * 56, 250, 50))}
    <g transform="translate(930 400)"><rect width={280} height={170} rx={10} fill={WHITE} stroke={INK} strokeWidth={8}/><rect x={-30} y={170} width={340} height={26} rx={10} fill={INK}/><circle cx={140} cy={85} r={22} fill={INK}/></g></g>);
  return (<g>{[0, 1, 2].map((i) => book(60, 580 - i * 56, 250, 50))}
    <g transform="translate(930 340)"><path d="M0 120 L130 10 L260 120 V230 H0Z" fill={WHITE} stroke={INK} strokeWidth={8} strokeLinejoin="round"/><rect x={100} y={140} width={60} height={90} fill={INK}/></g></g>);
};

export const Thumb: React.FC<TProps> = ({l1, l2, pose, prop}) => (
  <AbsoluteFill style={{background: WHITE}}>
    <div style={{position: "absolute", top: 26, width: "100%"}}><Line parts={l1} size={104}/><Line parts={l2} size={118}/></div>
    <svg width={1280} height={720} style={{position: "absolute", inset: 0}}>
      <Props prop={prop}/>
      <Character x={640} y={452} s={0.95} mood={MAP[pose][0]} pose={MAP[pose][1]}/>
      <rect x={0} y={640} width={1280} height={80} fill={INK}/>
    </svg>
  </AbsoluteFill>
);

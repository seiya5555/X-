import React from "react";
import {AbsoluteFill} from "remotion";
import "@fontsource/noto-sans-jp/900.css";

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

const Hero: React.FC<{pose: TProps["pose"]}> = ({pose}) => {
  // 原点=頭の中心。机の天面は y=+190 付近
  const eyeY = -6;
  return (<g>
    {/* 肩〜胴(机に隠れる) */}
    <path d="M-170 300 Q-175 150 -90 118 L90 118 Q175 150 170 300 Z" fill={INK}/>
    {/* 首 */}
    <rect x={-34} y={96} width={68} height={50} fill={INK}/>
    {/* 腕 */}
    {pose === "think" && (<>{ol("M-130 210 Q-200 110 -48 118", 56)}{ol("M130 210 Q200 110 48 118", 56)}<rect x={-62} y={96} width={124} height={48} rx={24} fill={INK}/></>)}
    {pose === "shock" && (<>{ol("M-120 200 L-230 70 L-250 -40", 56)}{ol("M120 200 L230 70 L250 -40", 56)}<circle cx={-252} cy={-52} r={34} fill={INK}/><circle cx={252} cy={-52} r={34} fill={INK}/></>)}
    {pose === "smug" && (<>{ol("M-120 200 Q-200 120 -150 40", 56)}{ol("M120 200 Q210 100 120 -30 L60 -70", 56)}<circle cx={-146} cy={28} r={32} fill={INK}/></>)}
    {pose === "idea" && (<>{ol("M-120 200 Q-190 140 -170 90", 56)}{ol("M120 200 L220 90 L210 -30", 56)}<circle cx={210} cy={-44} r={34} fill={INK}/></>)}
    {/* コイン頭 */}
    <circle cx={0} cy={0} r={126} fill={INK}/>
    <circle cx={0} cy={0} r={114} fill={GOLD}/>
    <circle cx={0} cy={0} r={92} fill="none" stroke={GOLD_D} strokeWidth={6}/>
    <path d="M-80 -70 A104 104 0 0 1 -20 -108" stroke="#fff4b8" strokeWidth={12} strokeLinecap="round" fill="none"/>
    
    {/* 目(白抜きで感情を出す) */}
    {[-42, 42].map((dx) => (<g key={dx}><ellipse cx={dx} cy={eyeY} rx={25} ry={pose === "shock" ? 32 : 27} fill={WHITE} stroke={INK} strokeWidth={5}/><circle cx={dx + (pose === "think" ? -4 : 0)} cy={eyeY + (pose === "think" ? 5 : 0)} r={pose === "shock" ? 7 : 11} fill={INK}/></g>))}
    {pose === "think" && <>{ol("M-74 -46 L-22 -38", 9)}{ol("M74 -46 L22 -38", 9)}</>}
    {pose === "shock" && <>{ol("M-76 -52 L-24 -62", 9)}{ol("M76 -52 L24 -62", 9)}<ellipse cx={0} cy={56} rx={16} ry={22} fill={INK}/></>}
    {pose === "smug" && <>{ol("M-76 -44 L-24 -52", 9)}{ol("M76 -52 L24 -44", 9)}{ol("M-26 50 Q12 66 40 36", 9)}</>}
    {pose === "idea" && <>{ol("M-20 56 Q0 70 20 56", 9)}<circle cx={160} cy={-96} r={30} fill={GOLD} stroke={INK} strokeWidth={6}/>{ol("M160 -134 V-148 M194 -120 L206 -130 M126 -120 L114 -130", 8)}</>}
    {/* 汗・集中線 */}
    {(pose === "think" || pose === "shock") && <>{ol("M-170 -70 L-146 -108", 10)}{ol("M170 -70 L146 -108", 10)}{ol("M-196 -20 L-168 -42", 10)}{ol("M196 -20 L168 -42", 10)}</>}
  </g>);
};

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
      <g transform="translate(640 428) scale(1.05)"><Hero pose={pose}/></g>
      <rect x={0} y={640} width={1280} height={80} fill={INK}/>
    </svg>
  </AbsoluteFill>
);

import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Audio, staticFile} from "remotion";
import "@fontsource/noto-sans-jp/900.css";
import "@fontsource/noto-sans-jp/700.css";
import {T} from "./theme";
import {Hero, Books, Coins, Arrow, Person, Mood} from "./pictos";

export type Scene = {
  type: "speech" | "compare" | "bars" | "people" | "bignumber" | "timeline" | "chain" | "list" | "quote" | "summary";
  text: string; hl?: string; sub: string; dur: number;
  mood?: Mood; prop?: "books" | "coins" | "none";
  bars?: {label: string; value: number; hl?: boolean}[]; unit?: string;
  left?: string; right?: string;          // compare
  total?: number; filled?: number; caption?: string;  // people
  num?: number; numUnit?: string;         // bignumber
  items?: string[];                       // timeline / chain / list / summary
  quote?: string; source?: string;        // quote
  example?: boolean;                      // 例の数字(画面に「例」バッジ)
};
export type Props = {scenes: Scene[]; audio?: string};
export const totalFrames = (s: Scene[], fps: number) => s.reduce((a, b) => a + Math.round(b.dur * fps), 0);

const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return (<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 38%, ${T.bg2} 0%, ${T.bg1} 62%, #121b1a 100%)`}}>
    <svg width={1920} height={1080} style={{position: "absolute", inset: 0, opacity: 0.07}}>
      {Array.from({length: 25}).map((_, i) => <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#fff" strokeWidth={1}/>)}
      {Array.from({length: 14}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#fff" strokeWidth={1}/>)}
    </svg>
    <svg width={1920} height={1080} style={{position: "absolute", inset: 0, opacity: 0.18}}>
      {Array.from({length: 18}).map((_, i) => <circle key={i} cx={(i * 337) % 1920} cy={((i * 211 + f * (0.25 + (i % 3) * 0.12)) % 1200) - 60} r={2 + (i % 3)} fill={T.yellow}/>)}
    </svg>
  </AbsoluteFill>);
};

const Title: React.FC<{text: string; hl?: string; p: number; y?: number}> = ({text, hl, p, y = 96}) => {
  const f = useCurrentFrame();
  const parts = hl && text.includes(hl) ? text.split(hl) : [text, ""];
  const sweep = interpolate(f, [10, 26], [0, 100], {extrapolateRight: "clamp", extrapolateLeft: "clamp"});
  return (<div style={{position: "absolute", top: y, width: "100%", textAlign: "center", fontFamily: T.font, fontWeight: 900, fontSize: T.fs.title, lineHeight: 1.2, color: T.white,
    opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: "0 6px 0 rgba(0,0,0,.35)"}}>
    {parts[0]}{hl && text.includes(hl) && (<span style={{position: "relative", color: T.yellow, display: "inline-block"}}>{hl}
      <span style={{position: "absolute", left: 0, bottom: -4, height: 12, width: `${sweep}%`, background: T.yellow, borderRadius: 6, opacity: 0.9}}/></span>)}{parts[1]}
  </div>);
};

const Badge: React.FC<{t: string}> = ({t}) => (<div style={{position: "absolute", right: 80, top: 70, padding: "8px 28px", borderRadius: 40, background: T.red, color: "#fff", fontFamily: T.font, fontWeight: 900, fontSize: 40}}>{t}</div>);

const SceneView: React.FC<{sc: Scene}> = ({sc}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = spring({frame: f, fps, config: {damping: 16, stiffness: 140}, durationInFrames: 16});
  const out = interpolate(f, [sc.dur * fps - 8, sc.dur * fps], [1, 0], {extrapolateLeft: "clamp"});
  const grow = interpolate(f, [10, 50], [0, 1], {extrapolateRight: "clamp", extrapolateLeft: "clamp"});
  const zoom = 1 + interpolate(f, [0, sc.dur * fps], [0, 0.04]);
  const pop = (i: number, d = 8) => spring({frame: f - 10 - i * d, fps, config: {damping: 14}, durationInFrames: 14});
  const F = T.font;
  return (
    <AbsoluteFill style={{opacity: out, transform: `scale(${zoom})`}}>
      <Title text={sc.text} hl={sc.hl} p={Math.min(1, p)}/>
      {sc.example && <Badge t="数字は例"/>}
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
        {sc.type === "speech" && (<g opacity={p}>
          {sc.prop === "books" && <Books x={300} y={880}/>}{sc.prop === "coins" && <Coins x={440} y={880}/>}
          <Hero x={sc.prop && sc.prop !== "none" ? 1100 : 960} y={520} s={1.2} mood={sc.mood} frame={f}/>
        </g>)}
        {sc.type === "compare" && (<g fontFamily={F} fontWeight={900} textAnchor="middle">
          <g transform={`scale(${0.9 + 0.1 * pop(0)}) `} style={{transformOrigin: "520px 600px"}}><rect x={180} y={340} width={660} height={470} rx={36} fill={T.card} stroke={T.dim} strokeWidth={6}/><text x={510} y={600} fontSize={84} fill={T.white}>{sc.left}</text></g>
          <text x={960} y={600} fontSize={72} fill={T.dim}>VS</text>
          <g style={{transformOrigin: "1400px 600px"}} transform={`scale(${0.9 + 0.1 * pop(1)})`}><rect x={1080} y={340} width={660} height={470} rx={36} fill={T.card} stroke={T.yellow} strokeWidth={8}/><text x={1410} y={600} fontSize={84} fill={T.yellow}>{sc.right}</text></g></g>)}
        {sc.type === "bars" && sc.bars && (() => { const m = Math.max(...sc.bars!.map((b) => b.value)); return (<g transform="translate(500 360)">
          {sc.bars!.map((b, i) => { const w = Math.max(10, (b.value / m) * 880 * Math.min(1, Math.max(0, grow * 1.4 - i * 0.2))); return (<g key={i} transform={`translate(0 ${i * 170})`}>
            <text x={-28} y={76} textAnchor="end" fontSize={62} fontWeight={700} fill={T.white} fontFamily={F}>{b.label}</text>
            <rect width={w} height={110} rx={18} fill={b.hl ? T.yellow : T.mint}/>
            <text x={w + 26} y={80} fontSize={72} fontWeight={900} fill={b.hl ? T.yellow : T.white} fontFamily={F}>{Math.round(b.value * Math.min(1, Math.max(0, grow * 1.4 - i * 0.2)))}{sc.unit ?? ""}</text></g>); })}</g>); })()}
        {sc.type === "people" && (() => { const tot = sc.total ?? 100, fl = Math.round((sc.filled ?? 0) * grow); return (<g>
          {Array.from({length: tot}).map((_, i) => <Person key={i} x={428 + (i % 20) * 56} y={430 + Math.floor(i / 20) * 92} s={1.5} color={i < fl ? T.yellow : "#5b706a"}/>)}
          <text x={960} y={915} textAnchor="middle" fontSize={76} fontWeight={900} fill={T.white} fontFamily={F}>{sc.caption}</text></g>); })()}
        {sc.type === "bignumber" && (<g textAnchor="middle" fontFamily={F} fontWeight={900}>
          <text x={960} y={720} fontSize={T.fs.num + 40} fill={T.yellow} style={{textShadow: "0 10px 0 rgba(0,0,0,.35)"}}>{Math.round((sc.num ?? 0) * grow).toLocaleString()}<tspan fontSize={110} fill={T.white}>{sc.numUnit}</tspan></text></g>)}
        {sc.type === "timeline" && sc.items && (<g fontFamily={F} fontWeight={900} textAnchor="middle">
          <line x1={240} y1={600} x2={240 + 1440 * grow} y2={600} stroke={T.dim} strokeWidth={8} strokeLinecap="round"/>
          {sc.items.map((it, i) => { const x = 240 + (1440 / (sc.items!.length - 1)) * i; const q = pop(i, 10); return (<g key={i} opacity={q} transform={`translate(${x} 0)`}><circle cy={600} r={32} fill={i === sc.items!.length - 1 ? T.yellow : T.mint} stroke={T.ink} strokeWidth={5}/><text y={730} fontSize={64} fill={T.white}>{it}</text></g>); })}</g>)}
        {sc.type === "chain" && sc.items && (<g fontFamily={F} fontWeight={900} textAnchor="middle">
          {sc.items.map((it, i) => { const n = sc.items!.length, w = 1500 / n, x = 210 + w * i + w / 2, q = pop(i, 12); return (<g key={i}>
            <g opacity={q}><rect x={x - w / 2 + 30} y={400} width={w - 60} height={360} rx={34} fill={T.card} stroke={i === n - 1 ? T.yellow : T.mint} strokeWidth={7}/><text x={x} y={600} fontSize={66} fill={i === n - 1 ? T.yellow : T.white}>{it}</text></g>
            {i < n - 1 && <Arrow x1={x + w / 2 - 22} y1={580} x2={x + w / 2 + 22} y2={580} p={q}/>}</g>); })}</g>)}
        {sc.type === "list" && sc.items && (<g fontFamily={F} fontWeight={900}>
          {sc.items.map((it, i) => { const q = pop(i, 14); return (<g key={i} opacity={q} transform={`translate(${400 + (1 - q) * 40} ${350 + i * 170})`}><circle cx={0} cy={42} r={44} fill={T.yellow}/><text x={0} y={62} textAnchor="middle" fontSize={56} fill={T.ink}>{i + 1}</text><text x={86} y={66} fontSize={76} fill={T.white}>{it}</text></g>); })}</g>)}
        {sc.type === "quote" && (<g fontFamily={F} textAnchor="middle" opacity={p}>
          <rect x={220} y={300} width={1480} height={520} rx={32} fill={T.card} stroke={T.mint} strokeWidth={6}/><rect x={220} y={300} width={16} height={520} rx={6} fill={T.mint}/>
          <text x={960} y={540} fontSize={70} fontWeight={900} fill={T.white}>{sc.quote}</text><text x={960} y={730} fontSize={46} fontWeight={700} fill={T.dim}>出典:{sc.source}</text></g>)}
        {sc.type === "summary" && sc.items && (<g fontFamily={F} fontWeight={900}>
          {sc.items.map((it, i) => { const q = pop(i, 18); return (<g key={i} opacity={q} transform={`translate(${300 + (1 - q) * 60} ${330 + i * 190})`}><rect width={1320} height={150} rx={30} fill={T.card} stroke={T.yellow} strokeWidth={6}/><text x={60} y={98} fontSize={72} fill={T.white}>✓ {it}</text></g>); })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};

export const Video: React.FC<Props> = ({scenes, audio}) => {
  const {fps} = useVideoConfig(); let t = 0;
  return (
    <AbsoluteFill>
      <Bg/>
      {audio && <Audio src={staticFile(audio)}/>}
      {scenes.map((sc, i) => { const from = t, d = Math.round(sc.dur * fps); t += d;
        return (<Sequence key={i} from={from} durationInFrames={d}>
          <SceneView sc={sc}/>
          <div style={{position: "absolute", bottom: 44, left: 120, right: 120, textAlign: "center", fontFamily: T.font, fontWeight: 700, fontSize: T.fs.sub, color: "#fff", lineHeight: 1.3,
            background: "rgba(0,0,0,.55)", borderRadius: 20, padding: "14px 36px"}}>{sc.sub}</div>
        </Sequence>); })}
    </AbsoluteFill>
  );
};

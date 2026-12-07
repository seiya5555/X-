import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Audio, staticFile} from "remotion";
import "@fontsource/noto-sans-jp/900.css";
import "@fontsource/noto-sans-jp/700.css";
import {C, Hero, Books, Arrow, Bars, Coins} from "./pictos";

export type Scene = {
  text: string;           // 画面の短い語(1画面1メッセージ)
  hl?: string;            // text中の強調1語(黄)
  sub: string;            // 下部字幕(ナレーション1文)
  dur: number;            // 秒
  pic?: "hero" | "books" | "arrow" | "bars" | "coins" | "none";
  pose?: string;
  bars?: {label: string; value: number; hl?: boolean}[];
  from?: string; to?: string;   // arrow用ラベル
};
export type Props = {scenes: Scene[]; audio?: string};
export const totalFrames = (s: Scene[], fps: number) => s.reduce((a, b) => a + Math.round(b.dur * fps), 0);

const Title: React.FC<{text: string; hl?: string; p: number}> = ({text, hl, p}) => {
  const parts = hl && text.includes(hl) ? text.split(hl) : [text, ""];
  return (
    <div style={{position: "absolute", top: 120, width: "100%", textAlign: "center", fontFamily: "Noto Sans JP", fontWeight: 900, fontSize: 104, lineHeight: 1.25, color: C.white,
      opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
      {parts[0]}{hl && text.includes(hl) && <span style={{color: C.yellow}}>{hl}</span>}{parts[1]}
    </div>
  );
};

const SceneView: React.FC<{sc: Scene}> = ({sc}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = spring({frame: f, fps, config: {damping: 200}, durationInFrames: 14});
  const out = interpolate(f, [sc.dur * fps - 6, sc.dur * fps], [1, 0], {extrapolateLeft: "clamp"});
  const grow = interpolate(f, [8, Math.min(sc.dur * fps - 10, 40)], [0, 1], {extrapolateRight: "clamp", extrapolateLeft: "clamp"});
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Title text={sc.text} hl={sc.hl} p={p}/>
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0, opacity: p}}>
        {sc.pic === "hero" && <Hero x={960} y={640} s={1.5} pose={sc.pose}/>}
        {sc.pic === "books" && <><Books x={420} y={800}/><Hero x={1180} y={640} s={1.4} pose={sc.pose ?? "think"}/></>}
        {sc.pic === "coins" && <><Coins x={560} y={830}/><Hero x={1220} y={640} s={1.4} pose={sc.pose}/></>}
        {sc.pic === "arrow" && (<g fontFamily="Noto Sans JP" fontWeight={900} fontSize={54} fill={C.white} textAnchor="middle">
          <rect x={260} y={470} width={520} height={190} rx={22} fill="none" stroke={C.white} strokeWidth={6}/><text x={520} y={590}>{sc.from}</text>
          <rect x={1140} y={470} width={520} height={190} rx={22} fill="none" stroke={C.yellow} strokeWidth={6}/><text x={1400} y={590} fill={C.yellow}>{sc.to}</text>
          <Arrow x1={800} y1={565} x2={1120} y2={565}/></g>)}
        {sc.pic === "bars" && sc.bars && <Bars x={620} y={380} items={sc.bars} progress={grow}/>}
      </svg>
    </AbsoluteFill>
  );
};

export const Video: React.FC<Props> = ({scenes, audio}) => {
  const {fps} = useVideoConfig();
  let t = 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.bg}}>
      {audio && <Audio src={staticFile(audio)}/>}
      {scenes.map((sc, i) => { const from = t; const d = Math.round(sc.dur * fps); t += d;
        return (<Sequence key={i} from={from} durationInFrames={d}>
          <SceneView sc={sc}/>
          {/* 字幕(黒帯+白文字+縁取り) */}
          <div style={{position: "absolute", bottom: 54, width: "100%", textAlign: "center", fontFamily: "Noto Sans JP", fontWeight: 700, fontSize: 46, color: "#fff",
            textShadow: "0 0 8px #000, 0 0 8px #000, 2px 2px 0 #000, -2px -2px 0 #000", padding: "0 160px"}}>{sc.sub}</div>
        </Sequence>); })}
    </AbsoluteFill>
  );
};

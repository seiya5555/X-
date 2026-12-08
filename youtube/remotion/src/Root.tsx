import React from "react";
import {Composition} from "remotion";
import {Video, Props, totalFrames} from "./Video";
import "@fontsource/noto-sans-jp/900.css";
import {Thumb, TProps} from "./Thumb";
import {Sheet} from "./Character";
import scenes from "../scenes.proto.json";

const FPS = 30;
const dthumb: TProps = {l1: [["お金が貯まらない人は"]], l2: [["意志", "r"], ["ではなく仕組み"]], pose: "think", prop: "piggy"};
export const Root: React.FC = () => (<>
  <Composition id="Main" component={Video} width={1920} height={1080} fps={FPS}
    durationInFrames={totalFrames(scenes as any, FPS)} defaultProps={{scenes: scenes as any} as Props}
    calculateMetadata={({props}) => ({durationInFrames: Math.max(1, totalFrames((props as Props).scenes, FPS))})}/>
  <Composition id="Thumb" component={Thumb} width={1280} height={720} fps={FPS} durationInFrames={1} defaultProps={dthumb}/>
  <Composition id="Sheet" component={Sheet} width={1920} height={1080} fps={FPS} durationInFrames={1}/>
</>);

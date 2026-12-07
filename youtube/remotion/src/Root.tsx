import React from "react";
import {Composition} from "remotion";
import {Video, Props, totalFrames} from "./Video";
import scenes from "../scenes.proto.json";

const FPS = 30;
export const Root: React.FC = () => (
  <Composition id="Main" component={Video} width={1920} height={1080} fps={FPS}
    durationInFrames={totalFrames(scenes as any, FPS)}
    defaultProps={{scenes: scenes as any} as Props}/>
);

import React from "react";
import { Composition } from "remotion";

const EfootballIntro: React.FC = () => {
  return (
    <div style={{
      width: "100%", height: "100%", display: "flex",
      flexDirection: "column", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(circle at center, #173b37 0%, #07110f 58%, #020504 100%)",
      color: "white", fontFamily: "Arial, sans-serif", overflow: "hidden"
    }}>
      <div style={{fontSize: 34, letterSpacing: 12, color: "#9ee8c8"}}>eFOOTBALL</div>
      <div style={{fontSize: 92, fontWeight: 900, marginTop: 28, textAlign: "center"}}>THE NEXT<br/>LEVEL</div>
      <div style={{fontSize: 24, letterSpacing: 7, marginTop: 36, color: "#d4f7e8"}}>YOUR FOOTBALL WORLD</div>
    </div>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="EfootballIntro"
    component={EfootballIntro}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
);

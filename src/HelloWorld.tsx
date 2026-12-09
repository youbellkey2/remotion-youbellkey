import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, 35], [0.85, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#101827",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        Hello Remotion!
      </div>
      <div style={{ marginTop: 24, color: "#a8b3c7", fontSize: 32 }}>
        Your video project starts here.
      </div>
    </AbsoluteFill>
  );
};

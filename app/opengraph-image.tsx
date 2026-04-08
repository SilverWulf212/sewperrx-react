import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sewper Rx — Patented bacteria. Less sludge. No odor.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const navy = "#0a1628";
  const cyan = "#5ee7df";
  const bone = "#f5f1e8";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: navy,
          backgroundImage: `radial-gradient(circle at 0% 100%, ${cyan}55 0%, ${cyan}1a 25%, ${navy} 60%)`,
          color: bone,
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: "0.18em",
              color: cyan,
              textTransform: "uppercase",
            }}
          >
            Patent #6884351
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: "serif",
              fontSize: 200,
              lineHeight: 0.95,
              fontWeight: 700,
              color: bone,
              letterSpacing: "-0.03em",
            }}
          >
            Sewper Rx
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 400,
              color: `${bone}cc`,
              letterSpacing: "-0.01em",
            }}
          >
            Patented bacteria. Less sludge. No odor.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 22,
              color: `${bone}99`,
              letterSpacing: "0.05em",
            }}
          >
            sewperrx.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

import { ImageResponse } from "next/og";

export const alt = "Kundan Kumar Yadav — Legal Engineering & Python/AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          padding: "72px 84px",
          fontFamily: "sans-serif",
          border: "1px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              border: "1px solid #333333",
              backgroundColor: "#141414",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
            }}
          >
            KY
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#a3a3a3",
            }}
          >
            PCMC, Pune, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#fafafa",
            }}
          >
            Kundan Kumar Yadav
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 400,
              color: "#a3a3a3",
              letterSpacing: "-0.01em",
            }}
          >
            Legal Engineering • Corporate Law • Python/AI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#737373",
          }}
        >
          <div>B.A. LL.B. • Yashwantrao Chavan Law College</div>
          <div style={{ color: "#e5e5e5" }}>kundanky.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

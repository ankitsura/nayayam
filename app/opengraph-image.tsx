import { ImageResponse } from "next/og";
import { FIRM } from "@/data/firm";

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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#101D32",
          padding: "72px 80px",
          border: "14px solid #172844",
          color: "#F7F5F0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: 18,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#B99A62",
          }}
        >
          <span>{FIRM.tagline}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 88,
              fontFamily: "Georgia, serif",
              letterSpacing: "0.08em",
              color: "#F7F5F0",
              lineHeight: 1.05,
            }}
          >
            {FIRM.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "rgba(247, 245, 240, 0.82)",
              maxWidth: "900px",
            }}
          >
            Chandigarh-based legal practice before the Supreme Court of India
            and Punjab and Haryana High Court.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(185, 154, 98, 0.45)",
            paddingTop: "24px",
            fontSize: 18,
            color: "rgba(247, 245, 240, 0.72)",
          }}
        >
          <span>Advocate {FIRM.founderName} • {FIRM.enrolmentNumber}</span>
          <span style={{ color: "#B99A62" }}>nayayam.in</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

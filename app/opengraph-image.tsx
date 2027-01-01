import { ImageResponse } from "next/og";
import { getSiteContent } from "@/lib/cms";
import { resolveSiteBaseOrigin } from "@/lib/seo";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const { firm, founder } = await getSiteContent();
  const host = new URL(resolveSiteBaseOrigin(firm.website)).host;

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
          <span>{firm.tagline}</span>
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
            {firm.name}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              color: "rgba(247, 245, 240, 0.82)",
              maxWidth: "900px",
            }}
          >
            {firm.heroSupportingText}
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
          <span>
            {[founder.designation, founder.name].filter(Boolean).join(" ")}
          </span>
          <span style={{ color: "#B99A62" }}>{host}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

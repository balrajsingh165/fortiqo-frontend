import { ImageResponse } from "next/og";
import { MARK_SVG } from "@/lib/marks";

export const OG_SIZE = { width: 1200, height: 630 };

function markUri(mark: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(MARK_SVG[mark] ?? MARK_SVG.fortiqo).toString("base64")}`;
}

export function renderCard({
  mark,
  eyebrow,
  title,
  subtitle,
  footer,
}: {
  mark: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
}) {
  const logo = markUri(mark);
  const home = markUri("fortiqo");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#faf9f6",
          backgroundImage:
            "radial-gradient(circle at 88% 0%, rgba(242,96,12,0.22), transparent 45%), radial-gradient(rgba(21,19,15,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 26px 26px",
          color: "#15130f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={logo} width={128} height={128} alt="" style={{ borderRadius: 30 }} />
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#c2410c",
              border: "2px solid #fbbf94",
              background: "#fff0e5",
              borderRadius: 999,
              padding: "8px 22px",
            }}
          >
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 38, color: "#4a453d", lineHeight: 1.3, maxWidth: 1000 }}>
            {subtitle}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700 }}>
            <img src={home} width={44} height={44} alt="" style={{ borderRadius: 11 }} />
            Fortiqo
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#736d64" }}>{footer}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

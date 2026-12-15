import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kibozera — Software and AI systems built for operations";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public/kz.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0C0C",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.14)",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <img
              src={logoSrc}
              alt=""
              width={52}
              height={52}
              style={{
                borderRadius: "12px",
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            />
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              Kibozera
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "4px",
              borderRadius: "999px",
              backgroundColor: "#DAFF01",
            }}
          />
          <h1
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "#FFFFFF",
            }}
          >
            Software and AI systems built for operations.
          </h1>
          <p
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              margin: 0,
              color: "#C4C4C4",
            }}
          >
            Full-stack web platforms, institutional portals, and private AI assistants.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#93948E",
          }}
        >
          <span>Registered MSME Enterprise · Tiruppur, Tamil Nadu, India · Serving Worldwide</span>
          <span style={{ color: "#DAFF01", fontWeight: 700 }}>kibozera.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

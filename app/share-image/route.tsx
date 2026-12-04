import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { portfolio } from "@/content/portfolio";
import { ShootingStar } from "@/components/portfolio/shooting-star";

// A build-time PNG: link crawlers need neither JavaScript nor WebGL.
export const runtime = "nodejs";
export const dynamic = "force-static";
export async function GET() {
  const poster = await readFile(join(process.cwd(), "public/character/poster.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#3259e3", color: "#f8f9f2", display: "flex", position: "relative", overflow: "hidden", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", position: "absolute", width: 700, height: 700, right: -260, top: -180, border: "1px solid #ffffff35", borderRadius: "50%" }} />
      <div style={{ display: "flex", position: "absolute", left: 54, top: 42, alignItems: "center", gap: 18 }}><ShootingStar /><div style={{ display: "flex", flexDirection: "column", fontSize: 26 }}><span>{portfolio.name}</span><span style={{ fontSize: 18, color: "#d8dfff", marginTop: 4 }}>{portfolio.title}</span></div></div>
      <div style={{ display: "flex", flexDirection: "column", position: "absolute", left: 54, top: 228, width: 735, fontSize: 64, lineHeight: 1.04, letterSpacing: "-3px" }}><span>{portfolio.headline.firstLine}</span><span style={{ color: "#d8f083", marginTop: 10 }}>{portfolio.headline.emphasis}</span></div>
      <div style={{ display: "flex", position: "absolute", left: 54, bottom: 48, fontSize: 22, color: "#e0e6ff" }}>{new URL(portfolio.siteUrl).hostname}</div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds this local PNG into the generated card. */}
      <img src={`data:image/png;base64,${poster.toString("base64")}`} alt="" width="470" height="470" style={{ position: "absolute", right: -35, bottom: -25 }} />
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400" } },
  );
}

import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

const cards: Record<string, [string, string, string]> = {
  portfolio: ["Engineering portfolio", "Dhyey Sanghvi", "Cloud security and backend engineering"],
  experience: ["Experience", "From telemetry to AI", "CloudFountain   ·   Projacs   ·   ASU   ·   Keepet"],
  skills: ["Skills", "Tools in practice", "Cloud security, detection, APIs and AI agents"],
  contact: ["Contact", "Let’s talk engineering", "Tempe, Arizona   ·   Open to relocation across the U.S."],
  education: ["Education", "Arizona State University", "Computer Science   ·   Cybersecurity   ·   Mathematics"],
  projects: ["Selected projects", "Engineering case studies", "Aegis   ·   Relay   ·   Gatehouse"],
  "aegis-cloud": ["Cloud security", "Aegis", "Investigating cloud spend with billing and access logs"],
  "relay-telemetry": ["Backend engineering", "Relay", "Verifying audit events after an outage"],
  "gatehouse-mcp": ["AI agent security", "Gatehouse", "Six simultaneous approvals. One test credit."]
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(cards).map(key => ({ key }));
}

export async function GET(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!Object.hasOwn(cards, key)) return new Response(null, { status: 404 });
  const [category, heading, subtitle] = cards[key];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#102b32", color: "#fff", padding: "68px 76px", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ color: "#8ce3d0", fontSize: 54, letterSpacing: -4 }}>ds.</div>
        <div style={{ fontSize: 25, color: "#c2d7da" }}>dhyeysanghvi.com</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ color: "#8ce3d0", fontSize: 24, letterSpacing: 5, textTransform: "uppercase" }}>{category}</div>
        <div style={{ fontSize: heading.length > 19 ? 82 : 110, letterSpacing: -4, margin: "20px 0" }}>{heading}</div>
        <div style={{ fontSize: 36, color: "#deeeed" }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 20, borderTop: "2px solid #487177", fontSize: 23 }}>
        <span>{profile.name}</span>
        <div style={{ display:"flex", alignItems:"flex-end" }}>
          {[12, 24, 18, 36, 26, 14, 32, 52, 35, 18, 24, 16, 22].map((height, i) =>
            <div key={i} style={{ width: 11, height, marginLeft: 6, background: i === 7 ? "#e9b265" : "#8ce3d0" }} />)}
        </div>
      </div>
    </div>, { width: 1200, height: 630 }
  );
}

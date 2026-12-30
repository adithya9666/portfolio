import { ImageResponse } from "next/og";
import { projects, getProjectBySlug } from "@/content/projects";
import { site } from "@/content/site";

export const alt = "Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const color = project?.coverColor ?? "#7c5cff";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090b",
          backgroundImage: `radial-gradient(circle at 15% 20%, ${color}38, transparent 50%)`,
          color: "#f4f4f6",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color }}>CASE STUDY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            {project?.name ?? "Project"}
          </div>
          {project?.subtitle ? (
            <div style={{ display: "flex", marginTop: 16, fontSize: 38, color: "#c9c9d3" }}>
              {project.subtitle}
            </div>
          ) : null}
          <div style={{ display: "flex", marginTop: 36, fontSize: 28, color: "#9a9aa6" }}>
            {(project?.tech ?? []).slice(0, 6).join(" · ")}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#9a9aa6" }}>
          {site.name} — {site.role}
        </div>
      </div>
    ),
    { ...size },
  );
}

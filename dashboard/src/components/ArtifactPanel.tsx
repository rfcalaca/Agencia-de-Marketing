import type { Artifact } from "@/types/state";

const TYPE_ICON: Record<Artifact["type"], string> = {
  video:    "🎬",
  image:    "🖼️",
  markdown: "📝",
  data:     "📊",
  pdf:      "📄",
  text:     "📃",
  file:     "📎",
};

function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${bytes} B`;
}

interface ArtifactPanelProps {
  artifacts: Artifact[];
  squadCode: string;
}

export function ArtifactPanel({ artifacts, squadCode }: ArtifactPanelProps) {
  if (artifacts.length === 0) return null;

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        Artefatos
        <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>
          {" "}({artifacts.length})
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {artifacts.map((artifact) => (
          <ArtifactRow key={artifact.path} artifact={artifact} squadCode={squadCode} />
        ))}
      </div>
    </div>
  );
}

function ArtifactRow({ artifact, squadCode }: { artifact: Artifact; squadCode: string }) {
  const icon = TYPE_ICON[artifact.type] ?? "📎";

  return (
    <div style={rowStyle}>
      <span style={{ fontSize: 16, lineHeight: 1 }}>{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {artifact.name}
        </div>
        <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 1 }}>
          {formatSize(artifact.size)}
          {artifact.path !== artifact.name && (
            <span style={{ marginLeft: 6, opacity: 0.6 }}>
              {artifact.path.replace(artifact.name, "").replace(/\/$/, "") || ""}
            </span>
          )}
        </div>
      </div>
      <span
        style={{
          fontSize: 10,
          padding: "2px 6px",
          borderRadius: 4,
          background: "var(--bg-secondary)",
          color: "var(--text-secondary)",
          textTransform: "uppercase",
          letterSpacing: 0.5,
          flexShrink: 0,
        }}
      >
        {artifact.type}
      </span>
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  background: "rgba(0,0,0,0.85)",
  borderTop: "1px solid var(--border)",
  padding: "10px 14px",
  maxHeight: 220,
  overflowY: "auto",
  backdropFilter: "blur(8px)",
  zIndex: 20,
};

const headerStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: 1,
  color: "var(--accent-cyan)",
  marginBottom: 8,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "6px 8px",
  borderRadius: 6,
  background: "rgba(255,255,255,0.04)",
  fontSize: 12,
  color: "var(--text-primary)",
};

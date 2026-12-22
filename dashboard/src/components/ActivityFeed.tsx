import { useEffect, useRef } from "react";
import { useSquadStore } from "@/store/useSquadStore";
import type { LogEntry } from "@/types/state";

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  } catch {
    return iso.slice(11, 19);
  }
}

function agentColor(agent: string): string {
  if (agent === "system") return "var(--text-secondary)";
  const colors = [
    "#5eead4", "#93c5fd", "#c4b5fd", "#fda4af", "#fdba74",
    "#86efac", "#fde68a", "#a5f3fc", "#d8b4fe", "#f9a8d4",
  ];
  let h = 0;
  for (let i = 0; i < agent.length; i++) h = (h * 31 + agent.charCodeAt(i)) & 0xffff;
  return colors[h % colors.length];
}

interface EntryRowProps {
  entry: LogEntry;
}

function EntryRow({ entry }: EntryRowProps) {
  return (
    <div style={rowStyle}>
      <span style={{ color: "var(--text-secondary)", flexShrink: 0, fontFamily: "monospace", fontSize: 11 }}>
        {formatTime(entry.ts)}
      </span>
      {entry.agent !== "system" && (
        <span style={{ color: agentColor(entry.agent), flexShrink: 0, fontWeight: 600, fontSize: 11 }}>
          {entry.agent}
        </span>
      )}
      <span style={{ flex: 1, color: "var(--text-primary)", wordBreak: "break-word", lineHeight: 1.4 }}>
        {entry.msg}
      </span>
    </div>
  );
}

export function ActivityFeed() {
  const selectedSquad = useSquadStore((s) => s.selectedSquad);
  const logs = useSquadStore((s) =>
    s.selectedSquad ? (s.squadLogs.get(s.selectedSquad) ?? []) : []
  );
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs.length]);

  if (!selectedSquad) return null;

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <span>Atividade</span>
        <span style={{ color: "var(--text-secondary)", fontWeight: 400 }}>
          {logs.length > 0 ? `${logs.length} entradas` : "aguardando..."}
        </span>
      </div>
      <div style={scrollStyle}>
        {logs.length === 0 ? (
          <div style={{ color: "var(--text-secondary)", fontSize: 12, padding: "8px 0" }}>
            Nenhuma atividade ainda. O runner escreverá logs aqui a cada atualização.
          </div>
        ) : (
          logs.map((entry, i) => <EntryRow key={i} entry={entry} />)
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  borderTop: "1px solid var(--border)",
  background: "var(--bg-primary)",
  height: 200,
  minHeight: 200,
  flexShrink: 0,
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "6px 14px",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: 1,
  color: "var(--accent-cyan)",
  borderBottom: "1px solid var(--border)",
  flexShrink: 0,
};

const scrollStyle: React.CSSProperties = {
  flex: 1,
  overflowY: "auto",
  padding: "6px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: 8,
  fontSize: 12,
  padding: "2px 0",
  alignItems: "flex-start",
};

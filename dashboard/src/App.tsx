import { Suspense, lazy } from "react";
import { useSquadSocket } from "@/hooks/useSquadSocket";
import { useSquadStore } from "@/store/useSquadStore";
import { SquadSelector } from "@/components/SquadSelector";
import { StatusBar } from "@/components/StatusBar";
import { ArtifactPanel } from "@/components/ArtifactPanel";
import { ActivityFeed } from "@/components/ActivityFeed";

const PhaserGame = lazy(() => import("@/game/PhaserGame"));

function SceneArea() {
  const selectedSquad = useSquadStore((s) => s.selectedSquad);
  const squadInfo = useSquadStore((s) =>
    s.selectedSquad ? s.squads.get(s.selectedSquad) : undefined,
  );
  const artifacts = useSquadStore((s) =>
    s.selectedSquad ? (s.activeStates.get(s.selectedSquad)?.artifacts ?? []) : []
  );

  if (!selectedSquad) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-secondary)",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 11 }}>Select a squad to monitor</span>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
      {squadInfo && (
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(0,0,0,0.7)",
            padding: "4px 10px",
            borderRadius: 6,
            fontSize: 12,
            color: "var(--text-primary)",
            pointerEvents: "none",
          }}
        >
          <span>{squadInfo.icon}</span>
          <span style={{ fontWeight: 600 }}>{squadInfo.name}</span>
        </div>
      )}
      <Suspense
        fallback={
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-secondary)",
              fontSize: 12,
            }}
          >
            Loading scene...
          </div>
        }
      >
        <PhaserGame />
      </Suspense>
      {selectedSquad && artifacts.length > 0 && (
        <ArtifactPanel artifacts={artifacts} squadCode={selectedSquad} />
      )}
    </div>
  );
}

export function App() {
  useSquadSocket();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          height: 40,
          minHeight: 40,
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-sidebar)",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: 0.5,
        }}
      >
        opensquad Dashboard
      </header>

      {/* Main content */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <SquadSelector />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <SceneArea />
          <ActivityFeed />
        </div>
      </div>

      {/* Footer */}
      <StatusBar />
    </div>
  );
}

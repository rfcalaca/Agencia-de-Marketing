import { create } from "zustand";
import type { LogEntry, SquadInfo, SquadState } from "@/types/state";

interface SquadStore {
  // State
  squads: Map<string, SquadInfo>;
  activeStates: Map<string, SquadState>;
  // Accumulated log per squad (survives state updates that omit log field)
  squadLogs: Map<string, LogEntry[]>;
  selectedSquad: string | null;
  isConnected: boolean;

  // Actions
  selectSquad: (name: string | null) => void;
  setConnected: (connected: boolean) => void;
  setSnapshot: (squads: SquadInfo[], activeStates: Record<string, SquadState>) => void;
  setSquadActive: (squad: string, state: SquadState) => void;
  updateSquadState: (squad: string, state: SquadState) => void;
  setSquadInactive: (squad: string) => void;
}

function mergeLog(existing: LogEntry[], incoming: LogEntry[] | undefined): LogEntry[] {
  if (!incoming || incoming.length === 0) return existing;
  // Deduplicate by ts+agent+msg, keep all unique entries, newest last
  const seen = new Set(existing.map((e) => `${e.ts}|${e.agent}|${e.msg}`));
  const appended = incoming.filter((e) => !seen.has(`${e.ts}|${e.agent}|${e.msg}`));
  const merged = [...existing, ...appended];
  // Keep at most 200 entries
  return merged.length > 200 ? merged.slice(merged.length - 200) : merged;
}

export const useSquadStore = create<SquadStore>((set) => ({
  squads: new Map(),
  activeStates: new Map(),
  squadLogs: new Map(),
  selectedSquad: null,
  isConnected: false,

  selectSquad: (name) => set({ selectedSquad: name }),

  setConnected: (connected) => set({ isConnected: connected }),

  setSnapshot: (squads, activeStates) =>
    set((prev) => {
      const nextLogs = new Map(prev.squadLogs);
      for (const [code, state] of Object.entries(activeStates)) {
        nextLogs.set(code, mergeLog(nextLogs.get(code) ?? [], state.log));
      }
      return {
        squads: new Map(squads.map((s) => [s.code, s])),
        activeStates: new Map(Object.entries(activeStates)),
        squadLogs: nextLogs,
      };
    }),

  setSquadActive: (squad, state) =>
    set((prev) => {
      const nextLogs = new Map(prev.squadLogs);
      nextLogs.set(squad, mergeLog(nextLogs.get(squad) ?? [], state.log));
      return {
        activeStates: new Map(prev.activeStates).set(squad, state),
        squadLogs: nextLogs,
      };
    }),

  updateSquadState: (squad, state) =>
    set((prev) => {
      const nextLogs = new Map(prev.squadLogs);
      nextLogs.set(squad, mergeLog(nextLogs.get(squad) ?? [], state.log));
      return {
        activeStates: new Map(prev.activeStates).set(squad, state),
        squadLogs: nextLogs,
      };
    }),

  setSquadInactive: (squad) =>
    set((prev) => {
      const next = new Map(prev.activeStates);
      next.delete(squad);
      return {
        activeStates: next,
        selectedSquad: prev.selectedSquad === squad ? null : prev.selectedSquad,
      };
    }),
}));

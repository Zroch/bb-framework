import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Tool =
  | "subfinder"
  | "sublist3r"
  | "dnsx"
  | "httpx"
  | "nmap"
  | "rustscan"
  | "dirsearch"
  | "takeover"
  | "fingerprint"
  | "notes"
  | "settings"
  | null;

export interface Host {
  domain: string;
  status?: number;         // code HTTP
  title?: string;          // html title
  tech?: string[];         // tech detected
  risks?: string[];        // risks / insights
  ip?: string;             // IP found
  cname?: string;          // if CNAME
  alive?: boolean;         // ping / httpx OK
}

//
// STORE GLOBAL
//

interface ReconState {
  // HEADER
  target: string;
  exclusions: string[];
  selectedTool: Tool;

  // SMART DASHBOARD
  globalResults: Host[];

  // ACTIONS HEADER
  setTarget: (value: string) => void;
  addExclusion: (value: string) => void;
  removeExclusion: (value: string) => void;
  setTool: (tool: Tool) => void;

  // ACTIONS GLOBAL RESULTS
  addGlobalResult: (entry: Host) => void;
  updateGlobalResult: (domain: string, patch: Partial<Host>) => void;
  clearGlobalResults: () => void;
}

export const useReconStore = create<ReconState>()(
  persist(
    (set, get) => ({
      //
      // HEADER
      //
      target: "",
      exclusions: [],
      selectedTool: null,

      //
      // SMART DASHBOARD
      //
      globalResults: [],

      //
      // ACTIONS — HEADER
      //
      setTarget: (value) => set({ target: value }),

      addExclusion: (value) =>
        set((state) => ({
          exclusions: [...state.exclusions, value],
        })),

      removeExclusion: (value) =>
        set((state) => ({
          exclusions: state.exclusions.filter((e) => e !== value),
        })),

      setTool: (tool) => set({ selectedTool: tool }),

      //
      // ACTIONS — GLOBAL RESULTS
      //
      addGlobalResult: (entry) =>
        set((state) => ({
          globalResults: [...state.globalResults, entry],
        })),

      updateGlobalResult: (domain, patch) =>
        set((state) => ({
          globalResults: state.globalResults.map((h) =>
            h.domain === domain ? { ...h, ...patch } : h
          ),
        })),

      clearGlobalResults: () => set({ globalResults: [] }),
    }),

    {
      name: "recon-storage",
    }
  )
);

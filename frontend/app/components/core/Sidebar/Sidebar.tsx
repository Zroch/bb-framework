"use client";

import { useReconStore } from "../../../store/useReconStore";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function Sidebar() {
  const { selectedTool, setTool } = useReconStore();

  const sections = [
    {
      title: "Recon",
      tools: [
        { id: "subfinder", label: "Subfinder" },
        { id: "sublist3r", label: "Sublist3r" },
        { id: "dnsx", label: "Dnsx" },
        { id: "httpx", label: "Httpx" },
      ],
    },
    {
      title: "Scanner",
      tools: [
        { id: "nmap", label: "Nmap" },
        { id: "rustscan", label: "Rustscan" },
        { id: "dirsearch", label: "Dirsearch" },
      ],
    },
    {
      title: "Analyse",
      tools: [
        { id: "takeover", label: "Takeover Check" },
        { id: "fingerprint", label: "Fingerprinting" },
      ],
    },
    {
      title: "Utilitaires",
      tools: [
        { id: "notes", label: "Notes" },
        { id: "settings", label: "Settings" },
      ],
    },
  ];

  return (
    <aside className="w-64 h-full border-r border-neutral-800 bg-neutral-900 p-4 flex flex-col gap-6 overflow-y-auto">

      <div>
        <div className="text-neutral-400 text-xs uppercase mb-2 tracking-wider">
          Général
        </div>

        <button
          onClick={() => setTool(null)}
          className={cn(
            "w-full text-left px-3 py-2 rounded-lg text-sm border transition-colors",
            selectedTool === null
              ? "bg-indigo-600 border-indigo-500 text-white shadow"
              : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-neutral-600"
          )}
        >
          Overview
        </button>

        <Separator className="my-4 bg-neutral-800" />
      </div>

      {sections.map((section) => (
        <div key={section.title}>
          
          <div className="text-neutral-400 text-xs uppercase mb-2 tracking-wider">
            {section.title}
          </div>

          <div className="flex flex-col gap-1">
            {section.tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setTool(tool.id as any)}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-lg text-sm border transition-colors",
                  selectedTool === tool.id
                    ? "bg-indigo-600 border-indigo-500 text-white shadow"
                    : "bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-neutral-600"
                )}
              >
                {tool.label}
              </button>
            ))}
          </div>

          <Separator className="my-4 bg-neutral-800" />
        </div>
      ))}

    </aside>
  );
}

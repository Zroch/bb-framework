"use client";

import { Card } from "@/components/ui/card";
import { useReconStore } from "../../../store/useReconStore";

import SubfinderPanel from "../../ToolPanel/SubfinderPanel";
import Sublist3rPanel from "../../ToolPanel/Sublist3rPanel";
import DnsxPanel from "../../ToolPanel/DsnxPanel";
import HttpxPanel from "../../ToolPanel/HttpxPanel";
import React from "react";

const panels: Record<string, React.ReactNode> = {
  subfinder: <SubfinderPanel />,
  sublist3r: <Sublist3rPanel />,
  dnsx: <DnsxPanel />,
  httpx: <HttpxPanel />,
};

export default function ToolPanel({ tool }: { tool: string | null }) {

  return (
    <Card className="p-6 bg-neutral-900 border-neutral-800">
      {!tool && (
        <p className="text-neutral-500 text-sm">
          Sélectionne un outil dans la sidebar pour commencer.
        </p>
      )}

      {tool && panels[tool]}
    </Card>
  );
}

"use client";

import { useReconStore } from "../../../store/useReconStore";
import ToolPanel from "./ToolPanel";
import ResultTabs from "./ResultTabs";
import SmartDashboard from "../../dashboard/SmartDashboard";

export default function MainPanel() {
  const selectedTool = useReconStore((s) => s.selectedTool);

  return (
    <div className="flex flex-col gap-6">

      {!selectedTool && <SmartDashboard />}

      {selectedTool && (
        <>
          <ToolPanel tool={selectedTool} />
          <ResultTabs />
        </>
      )}

    </div>
  );
}

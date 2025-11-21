"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ResultArea from "./ResultArea";

export default function ResultTabs() {
  return (
    <Tabs defaultValue="results" className="w-full">
      <TabsList className="bg-neutral-900 border border-neutral-800">
        <TabsTrigger value="results">Résultats</TabsTrigger>
        <TabsTrigger value="raw">Raw</TabsTrigger>
        <TabsTrigger value="json">JSON</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>

      <TabsContent value="results">
        <ResultArea />
      </TabsContent>

      <TabsContent value="raw">
        <div className="p-4 text-neutral-400 text-sm">
          (Output brut ici)
        </div>
      </TabsContent>

      <TabsContent value="json">
        <div className="p-4 text-neutral-400 text-sm">
          (Output JSON ici)
        </div>
      </TabsContent>

      <TabsContent value="logs">
        <div className="p-4 text-neutral-400 text-sm">
          (Logs ici)
        </div>
      </TabsContent>
    </Tabs>
  );
}

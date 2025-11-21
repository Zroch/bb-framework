"use client";

import { Card } from "@/components/ui/card";

export default function ResultArea() {
  return (
    <Card className="mt-4 p-6 bg-neutral-900 border-neutral-800">
      <p className="text-neutral-500 text-sm">
        Les résultats de l'analyse apparaîtront ici.
      </p>
    </Card>
  );
}

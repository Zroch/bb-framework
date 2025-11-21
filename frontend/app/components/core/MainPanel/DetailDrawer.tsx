"use client";

import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";

export default function DetailDrawer() {
  return (
    <Sheet>
      <SheetTrigger className="hidden" /> 

      <SheetContent side="right" className="w-96 bg-neutral-900 border-neutral-800">
        <h2 className="text-lg font-semibold mb-4">Détails</h2>
        <p className="text-neutral-500 text-sm">
          (Détails avancés d’un sous-domaine, endpoint, host…)
        </p>
      </SheetContent>
    </Sheet>
  );
}

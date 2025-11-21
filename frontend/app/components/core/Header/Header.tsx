"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useReconStore } from "../../../store/useReconStore";
import { Check, Trash } from "lucide-react";

export default function Header() {
  const { 
    target, setTarget, 
    exclusions, addExclusion, removeExclusion,
    clearGlobalResults
  } = useReconStore();

  const [tempTarget, setTempTarget] = useState(target);
  const [exclInput, setExclInput] = useState("");
  const [validated, setValidated] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  function validateTarget() {
    if (!tempTarget.trim()) return;
    setTarget(tempTarget.trim());
    setValidated(true);
    setTimeout(() => setValidated(false), 1200);
  }

  function handleDeleteDatabase() {
    clearGlobalResults();
    setTarget("");
    setTempTarget("");
    setDeleteOpen(false);
  }

  return (
    <header className="w-full border-b border-neutral-800 bg-neutral-900 px-6 h-16 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <Input
          value={tempTarget}
          onChange={(e) => setTempTarget(e.target.value)}
          placeholder="example.com"
          className="w-60 bg-neutral-800 border-neutral-700 text-neutral-200"
        />

        <Button onClick={validateTarget} className="bg-indigo-600 hover:bg-indigo-700">
          Valider
        </Button>

        {target && (
          <Badge
            variant="outline"
            className={`flex items-center gap-1 border-neutral-600 text-neutral-300 transition-all
              ${validated ? "border-green-500 text-green-400 shadow-md shadow-green-500/30" : ""}
            `}
          >
            <Check size={14} className={validated ? "text-green-400" : "text-neutral-400"} />
            {target}
          </Badge>
        )}

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary" className="bg-neutral-800 border border-neutral-700">
              Exclusions
            </Button>
          </DialogTrigger>

          <DialogContent className="bg-neutral-900 border-neutral-800 text-neutral-200">
            <DialogHeader>
              <DialogTitle>Gérer les sous-domaines exclus</DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-2 mt-2">
              {exclusions.length === 0 && (
                <p className="text-neutral-500 text-sm">Aucune exclusion définie.</p>
              )}

              {exclusions.map((exc) => (
                <div 
                  key={exc} 
                  className="flex items-center justify-between bg-neutral-800 px-3 py-2 rounded-lg border border-neutral-700"
                >
                  <span className="text-sm">{exc}</span>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={() => removeExclusion(exc)}
                  >
                    Supprimer
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <Input
                value={exclInput}
                onChange={(e) => setExclInput(e.target.value)}
                placeholder="*.dev.example.com"
                className="bg-neutral-800 border-neutral-700"
              />
              <Button onClick={() => {
                if (!exclInput.trim()) return;
                addExclusion(exclInput.trim());
                setExclInput("");
              }}>
                Ajouter
              </Button>
            </div>

          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">

        <Badge variant="outline" className="border-neutral-700 text-neutral-400">
          Aucun scan en cours
        </Badge>

        <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <DialogTrigger asChild>
            <Button variant="destructive" size="sm" className="flex items-center gap-2">
              <Trash size={14} />
              Supprimer DB
            </Button>
          </DialogTrigger>

          <DialogContent className="bg-neutral-900 border-neutral-800 text-neutral-200">
            <DialogHeader>
              <DialogTitle>Supprimer toute la base de données ?</DialogTitle>
            </DialogHeader>

            <p className="text-neutral-400 text-sm">
              Cette action est irréversible.  
              Toutes les découvertes, résultats et données recon seront supprimées.
            </p>

            <div className="flex justify-end mt-6 gap-3">
              <Button variant="outline" onClick={() => setDeleteOpen(false)}>
                Annuler
              </Button>
              <Button 
                variant="destructive"
                onClick={handleDeleteDatabase}
              >
                Supprimer
              </Button>
            </div>
          </DialogContent>
        </Dialog>

      </div>

    </header>
  );
}

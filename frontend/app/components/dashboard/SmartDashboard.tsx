"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useReconStore } from "../../store/useReconStore";
import { Play, ArrowRight } from "lucide-react";

export default function SmartDashboard() {
  const { globalResults, clearGlobalResults } = useReconStore();

  const interesting = globalResults.filter((h) =>
    h.status === 200 ||
    h.status === 403 ||
    h.status === 500 ||
    (h.risks && h.risks.length > 0) ||
    (h.tech && h.tech.length > 0)
  );

  const totalRisks = interesting.reduce(
    (acc, h) => acc + (h.risks?.length || 0), 
    0
  );

  return (
    <div className="flex flex-col gap-10">

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Overview</h1>

        <Button 
          className="bg-indigo-600 hover:bg-indigo-700 flex items-center gap-2 px-5"
        >
          <Play size={16} />
          Scan complet
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-neutral-400 text-sm">
              Sous-domaines trouvés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{globalResults.length}</div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-neutral-400 text-sm">
              Assets intéressants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{interesting.length}</div>
          </CardContent>
        </Card>

        <Card className="bg-neutral-900 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-neutral-400 text-sm">
              Risques détectés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">{totalRisks}</div>
          </CardContent>
        </Card>

      </div>

      <div className="flex flex-col gap-4">
        
        <h2 className="text-xl text-white font-semibold">Assets intéressants</h2>

        {interesting.length === 0 && (
          <p className="text-neutral-500 text-sm">Aucun asset notable pour l’instant.</p>
        )}

        <div className="flex flex-col gap-4">
          {interesting.map((host) => (
            <Card key={host.domain} className="bg-neutral-900 border-neutral-800">
              <CardContent className="p-4">

                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">{host.domain}</span>

                  <div className="flex items-center gap-2">
                    {host.status && (
                      <Badge variant="outline" className="border-neutral-600 text-neutral-300">
                        {host.status}
                      </Badge>
                    )}

                    {host.tech?.map((t) => (
                      <Badge 
                        key={t}
                        className="bg-neutral-800 border border-neutral-700 text-neutral-300"
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>

                {host.risks && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {host.risks.map((r) => (
                      <Badge key={r} variant="destructive">
                        {r}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3 mt-4">
                  <Button size="sm" className="bg-neutral-800 hover:bg-neutral-700">
                    Ouvrir
                  </Button>
                  <Button size="sm" className="bg-neutral-800 hover:bg-neutral-700">
                    HTTPx
                  </Button>
                  <Button size="sm" className="bg-neutral-800 hover:bg-neutral-700">
                    Nuclei
                  </Button>
                  <Button size="sm" className="bg-neutral-800 hover:bg-neutral-700">
                    Dirsearch
                  </Button>

                  <Button 
                    size="sm" 
                    variant="outline"
                    className="ml-auto flex items-center gap-1"
                  >
                    Inspecter
                    <ArrowRight size={14} />
                  </Button>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>

      <div>
        <h2 className="text-xl text-white font-semibold mb-4">Insights & Risques</h2>

        {totalRisks === 0 ? (
          <p className="text-neutral-500 text-sm">Aucun risque détecté pour l'instant.</p>
        ) : (
          <ul className="text-neutral-300 text-sm list-disc ml-6">
            {interesting.flatMap((h) =>
              (h.risks || []).map((r) => (
                <li key={`${h.domain}-${r}`}>
                  <span className="font-semibold">{h.domain}</span> : {r}
                </li>
              ))
            )}
          </ul>
        )}
      </div>

    </div>
  );
}

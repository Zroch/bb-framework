"use client";

import { useState } from "react";

type Sublist3rResult = {
  scanId: string;
  status: string;
  output: string;
};

export default function Dashboard() {
  const [target, setTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Sublist3rResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  async function runSublist3r(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        "http://localhost:4000/api/tools/sublist3r/run",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ target }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Erreur lors de l'exécution de sublist3r"
        );
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message ?? "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  async function resetDb() {
    setResetMessage(null);
    setError(null);
    try {
      const res = await fetch("http://localhost:4000/api/admin/reset-db", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Erreur lors du reset");
      }
      setResetMessage("Base de données réinitialisée.");
    } catch (err: any) {
      setError(err.message ?? "Erreur inconnue lors du reset");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Top bar */}
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">
            Visual Kali Orchestrator
          </h1>
          <nav className="flex gap-4 text-sm text-slate-300">
            <span className="font-medium text-sky-400">Dashboard</span>
            <span className="cursor-not-allowed text-slate-500">Recon</span>
            <span className="cursor-not-allowed text-slate-500">Enum</span>
            <span className="cursor-not-allowed text-slate-500">Vuln Scan</span>
          </nav>
        </header>

        {/* Stats cards */}
        <section className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Scans aujourd&apos;hui</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">En cours</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Succès</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-400">Erreurs</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-[2fr,1fr]">
          {/* Sublist3r */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold">Sublist3r</h2>
            <p className="mb-4 text-sm text-slate-400">
              Découverte de sous-domaines (à utiliser uniquement sur des cibles
              autorisées : bug bounty / engagements légitimes).
            </p>

            <form onSubmit={runSublist3r} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm text-slate-300">
                  Domaine cible
                </label>
                <input
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="ex: example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-sky-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !target}
                className="inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-700"
              >
                {loading ? "Exécution..." : "Lancer sublist3r"}
              </button>
            </form>

            {/* Résultats */}
            <div className="mt-6">
              {error && (
                <div className="mb-3 rounded-xl bg-red-900/40 px-3 py-2 text-sm text-red-200">
                  {error}
                </div>
              )}

              {result && (
                <div className="space-y-2">
                  <p className="text-xs text-slate-400">
                    Scan ID : <span className="font-mono">{result.scanId}</span>
                  </p>
                  <p className="text-xs text-slate-400">
                    Statut :{" "}
                    <span className="font-semibold text-emerald-400">
                      {result.status}
                    </span>
                  </p>
                  <div className="mt-2 max-h-64 overflow-auto rounded-xl border border-slate-800 bg-black/60 p-3 text-xs font-mono text-slate-200 whitespace-pre-line">
                    {result.output || "<aucune sortie>"}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Administration */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold">Administration</h2>
            <p className="mb-4 text-sm text-slate-400">
              Outils globaux du framework.
            </p>

            <button
              type="button"
              onClick={resetDb}
              className="mb-3 inline-flex items-center rounded-xl bg-rose-700 px-4 py-2 text-sm font-medium text-white hover:bg-rose-600"
            >
              Reset complet de la base
            </button>

            {resetMessage && (
              <p className="text-xs text-emerald-400">{resetMessage}</p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

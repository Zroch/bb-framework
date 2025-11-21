"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function SubfinderPanel() {
  const [recursive, setRecursive] = useState(false);
  const [bruteforce, setBruteforce] = useState(false);
  const [threads, setThreads] = useState("10");

  return (
    <div className="flex flex-col gap-6">

      <h2 className="text-xl font-semibold text-white">Subfinder — Configuration</h2>

      <div className="flex flex-col gap-4">

        <div className="flex items-center justify-between">
          <Label className="text-neutral-300">Recherche récursive</Label>
          <Switch checked={recursive} onCheckedChange={setRecursive} />
        </div>

        <div className="flex items-center justify-between">
          <Label className="text-neutral-300">Bruteforce</Label>
          <Switch checked={bruteforce} onCheckedChange={setBruteforce} />
        </div>

        <div className="flex items-center justify-between">
          <Label className="text-neutral-300">Threads</Label>
          <Input
            className="w-24 bg-neutral-800 border-neutral-700"
            value={threads}
            onChange={(e) => setThreads(e.target.value)}
          />
        </div>

      </div>

      <Button className="bg-indigo-600 hover:bg-indigo-700 w-fit px-6">
        Lancer Subfinder
      </Button>
    </div>
  );
}

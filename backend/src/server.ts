import express from "express";
import cors from "cors";
import { z } from "zod";
import { prisma } from "./db.js";
import { sublist3rRunner } from "./tools/sublist3r.js";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Healthcheck
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// Validation requête
const sublist3rSchema = z.object({
  target: z.string().min(1),
});

// Route Sublist3r
app.post("/api/tools/sublist3r/run", async (req, res) => {
  const parsed = sublist3rSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Requête invalide" });
  }

  try {
    const result = await sublist3rRunner(parsed.data);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({
      message: err.message || "Erreur interne Sublist3r",
    });
  }
});

// Reset DB
app.post("/api/admin/reset-db", async (_req, res) => {
  try {
    await prisma.scan.deleteMany({});
    res.json({ ok: true });
  } catch (err: any) {
    res.status(500).json({ message: "Erreur lors du reset" });
  }
});

const port = 4000;
app.listen(port, () => {
  console.log(`Backend Express running on http://localhost:${port}`);
});

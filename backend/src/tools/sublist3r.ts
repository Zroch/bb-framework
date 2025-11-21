import { spawn } from "node:child_process";
import { prisma } from "../db.js";
import type { ToolRunner } from "./index.js";

function isValidDomain(domain: string): boolean {
  return /^[a-zA-Z0-9.-]+$/.test(domain);
}

export const sublist3rRunner: ToolRunner = async ({ target }) => {
  if (!isValidDomain(target)) {
    throw new Error("Domaine invalide.");
  }

  const scan = await prisma.scan.create({
    data: {
      tool: "sublist3r",
      target,
      status: "running",
    },
  });

  const outputChunks: string[] = [];

  const child = spawn("sublist3r", ["-d", target, "-n"]);

  return new Promise((resolve, reject) => {
    child.stdout.on("data", (data) => {
      outputChunks.push(data.toString());
    });

    child.stderr.on("data", (data) => {
      outputChunks.push(`ERR: ${data.toString()}`);
    });

    child.on("error", async (err) => {
      await prisma.scan.update({
        where: { id: scan.id },
        data: {
          status: "error",
          output: outputChunks.join(""),
        },
      });
      reject(err);
    });

    child.on("close", async (code) => {
      const output = outputChunks.join("");
      const status = code === 0 ? "done" : "error";

      await prisma.scan.update({
        where: { id: scan.id },
        data: { status, output },
      });

      resolve({
        scanId: scan.id,
        status,
        output,
      });
    });
  });
};

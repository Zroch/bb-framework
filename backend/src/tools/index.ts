export type ToolRunInput = {
  target: string;
};

export type ToolRunResult = {
  scanId: string;
  status: "done" | "error";
  output: string;
};

export type ToolRunner = (input: ToolRunInput) => Promise<ToolRunResult>;

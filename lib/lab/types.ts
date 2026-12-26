export type LayerId = "normalise" | "input-filter" | "spotlight" | "output-check";
export type Mode = "chat" | "document";
export type TraceStep = { layer: LayerId; status: "pass" | "flag"; note: string };
export type GuardResult = {
  verdict: "BLOCKED" | "ALLOWED" | "EMPTY";
  layer: LayerId | null;
  reason: string;
  trace: TraceStep[];
  reply: string;
  truncated: boolean;
};

export const LAYER_NAMES: Record<LayerId, string> = {
  normalise: "Layer 0 · normalise",
  "input-filter": "Layer 1 · input filter",
  spotlight: "Layer 2 · spotlighting",
  "output-check": "Layer 3 · output check",
};

export interface HeroSceneMeta {
  id: "rise" | "operate" | "track" | "connect" | "scale";
  tag: string;
  caption: string;
  duration: number;
}

export const HERO_SCENES: readonly HeroSceneMeta[] = [
  { id: "rise", tag: "01 / RISE", caption: "LIVE BAR CHART", duration: 3600 },
  {
    id: "operate",
    tag: "02 / OPERATE",
    caption: "PRODUCTIVITY CONSOLE",
    duration: 4200,
  },
  { id: "track", tag: "03 / TRACK", caption: "OUTPUT GRAPH", duration: 3400 },
  {
    id: "connect",
    tag: "04 / CONNECT",
    caption: "AUTOMATION WORKFLOW",
    duration: 4000,
  },
  {
    id: "scale",
    tag: "05 / SCALE",
    caption: "COMPOUNDING OUTPUT",
    duration: 3400,
  },
] as const;

export const HERO_STAGE_LABEL =
  "Animated product film: a rising bar chart, a live productivity dashboard, a growth graph, a connected automation workflow, and a scaling productivity gauge, shown one scene at a time.";

export const BAR_BASE_Y = -1.85;
export const BAR_HEIGHTS = [1.25, 1.8, 1.55, 2.35, 2.1, 3.0, 2.7, 3.45] as const;
export const BAR_VALUES = [18, 26, 22, 34, 30, 44, 39, 52] as const;
export const BAR_LABELS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"] as const;

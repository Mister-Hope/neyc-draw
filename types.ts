export type FormationType = "kernel" | "brick";

export interface PrizeCategory {
  id: number;
  name: string;
  count: number;
  description: string;
  round: number;
  groupInRound: "A" | "B" | "C";
  stageName: string;
  stageAccent: string;
  formation: FormationType;
  themeProp: "dawn" | "pond" | "bamboo" | "plum" | "gate" | "screen" | "moon" | "altar";
}

export interface Winner {
  name: string;
  prizeName: string;
  prizeId: number;
}

export interface RoundMeta {
  round: number;
  title: string;
  motto: string;
}

export enum AppStage {
  START = "START",
  ROUND_INTRO = "ROUND_INTRO",
  DRAWING = "DRAWING",
  INTERMEDIATE_RESULTS = "INTERMEDIATE_RESULTS",
  FINAL_BLESSING = "FINAL_BLESSING",
  RESULTS = "RESULTS",
}

export type ScenePhase =
  | "gate_closed"
  | "gate_opening"
  | "round_overview"
  | "stage_idle"
  | "draw_charging"
  | "draw_flying"
  | "draw_settled"
  | "finale"
  | "results_overview";

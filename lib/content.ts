import exercisesRaw from "@/data/exercises.json";
import packsRaw from "@/data/business-packs.json";

export type Exercise = {
  id: string;
  type: "GAP_FILL" | "MULTIPLE_CHOICE" | "SENTENCE_ORDER" | "DICTATION" | "DIALOGUE";
  prompt: string;
  answer: string;
  explanation: string;
  options?: string[] | null;
  sentenceParts?: string[] | null;
  cefr: "A2" | "B1" | "B2" | "C1";
  skill: string;
  grammarPoint: string;
  topic: string;
  tags: string[];
  isBusiness: boolean;
  scenarioPack?: string | null;
  difficulty: number;
  xp: number;
};

export type ScenarioPack = {
  name: string;
  description: string;
  keyPhrases: string[];
  vocab: string[];
};

export const exerciseSeed = exercisesRaw as Exercise[];
export const scenarioPacks = packsRaw as ScenarioPack[];

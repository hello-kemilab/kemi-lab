import "server-only";

export type IngredientAnalysisInput = {
  ingredients: string[];
};

export type IngredientFinding = {
  ingredient: string;
  category: "benefit" | "concern" | "neutral" | "unknown";
  note: string;
};

export type IngredientAnalysisResult = {
  findings: IngredientFinding[];
  summary: {
    concerns: number;
    benefits: number;
    neutrals: number;
    unknowns: number;
  };
};

// IMPORTANT:
// This module is intentionally server-only. Do not import it from client components.
// Keep any proprietary / business-specific logic here.
//
// For now, this is a minimal scaffold with deterministic rules.
// Replace the mapping + heuristics with your real KEMI logic.
const KNOWN: Record<string, IngredientFinding["category"]> = {
  "niacinamide": "benefit",
  "hyaluronic acid": "benefit",
  "ceramide": "benefit",
  "panthenol": "benefit",
  "salicylic acid": "concern",
  "fragrance": "concern",
  "alcohol denat": "concern",
};

const NOTES: Record<string, string> = {
  "niacinamide": "피부 장벽/톤 개선에 도움을 줄 수 있어요.",
  "hyaluronic acid": "보습에 도움을 줄 수 있어요.",
  "ceramide": "장벽 유지에 도움을 줄 수 있어요.",
  "panthenol": "진정/보습에 도움을 줄 수 있어요.",
  "salicylic acid": "각질/피지 케어에 도움될 수 있지만 민감 피부는 주의가 필요해요.",
  "fragrance": "민감 피부에는 자극 요인이 될 수 있어요.",
  "alcohol denat": "건조/자극을 유발할 수 있어요.",
};

function normalize(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

export function analyzeIngredients(input: IngredientAnalysisInput): IngredientAnalysisResult {
  const findings: IngredientFinding[] = input.ingredients
    .map(normalize)
    .filter(Boolean)
    .map((ingredient) => {
      const category = KNOWN[ingredient] ?? "unknown";
      const note =
        NOTES[ingredient] ??
        (category === "unknown"
          ? "데이터가 아직 없어요. (추후 KEMI DB/룰로 보강 예정)"
          : "기본 규칙에 의해 분류되었어요.");
      return { ingredient, category, note };
    });

  const summary = findings.reduce(
    (acc, f) => {
      if (f.category === "benefit") acc.benefits += 1;
      else if (f.category === "concern") acc.concerns += 1;
      else if (f.category === "neutral") acc.neutrals += 1;
      else acc.unknowns += 1;
      return acc;
    },
    { concerns: 0, benefits: 0, neutrals: 0, unknowns: 0 }
  );

  return { findings, summary };
}


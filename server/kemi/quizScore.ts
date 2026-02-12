import "server-only";

export type SkinQuizAnswers = Record<string, string | number | boolean | null>;

export type SkinQuizScoreResult = {
  totalScore: number; // 0~100
  breakdown: Array<{
    key: string;
    score: number; // -?
    note: string;
  }>;
  tags: string[];
};

// IMPORTANT:
// This is a server-only scaffold. Put proprietary scoring rules here.
// Keep the client unaware of raw scoring logic by calling via API routes or Server Actions.
export function calculateSkinQuizScore(answers: SkinQuizAnswers): SkinQuizScoreResult {
  // Minimal deterministic scaffold:
  // - Map some known answer keys to scores.
  // - Clamp to 0~100.
  const breakdown: SkinQuizScoreResult["breakdown"] = [];

  const dryness = Number(answers["dryness"] ?? 0); // 0~5 expected
  if (!Number.isNaN(dryness)) {
    const score = Math.round((dryness / 5) * -20); // higher dryness reduces score
    breakdown.push({ key: "dryness", score, note: "건조함 응답 반영" });
  }

  const oiliness = Number(answers["oiliness"] ?? 0); // 0~5 expected
  if (!Number.isNaN(oiliness)) {
    const score = Math.round((oiliness / 5) * -10);
    breakdown.push({ key: "oiliness", score, note: "유분감 응답 반영" });
  }

  const sensitivity = Boolean(answers["sensitive"] ?? false);
  if (sensitivity) {
    breakdown.push({ key: "sensitive", score: -15, note: "민감 피부 가중치" });
  }

  const base = 100;
  const delta = breakdown.reduce((sum, b) => sum + b.score, 0);
  const totalScore = Math.max(0, Math.min(100, base + delta));

  const tags: string[] = [];
  if (dryness >= 4) tags.push("dry");
  if (oiliness >= 4) tags.push("oily");
  if (sensitivity) tags.push("sensitive");

  return { totalScore, breakdown, tags };
}


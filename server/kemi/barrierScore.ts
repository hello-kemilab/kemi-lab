import "server-only";

// ---------------------------------------------------------------------------
// Barrier Score Engine
// 현재 루틴의 진정 점수를 0-100으로 수치화
// ---------------------------------------------------------------------------

export type BarrierScoreInput = {
  productIds: string[];
};

export type BarrierScoreResult = {
  score: number;
  level: "low" | "moderate" | "high";
  breakdown: {
    soothingTotal: number;
    irritationTotal: number;
    synergyBonus: number;
    conflictPenalty: number;
  };
  recommendation: string | null;
};

// TODO: Replace with Supabase queries against
// `product_ingredients`, `barrier_score_weights`, `interaction_rules`.
// For now, returns a placeholder based on product count heuristic.
export function calculateBarrierScore(input: BarrierScoreInput): BarrierScoreResult {
  const count = input.productIds.length;

  // Placeholder: simple heuristic until DB is connected
  const baseScore = Math.min(count * 15, 60);
  const variance = count > 0 ? 20 : 0;
  const score = Math.min(baseScore + variance, 100);

  let level: BarrierScoreResult["level"];
  let recommendation: string | null;

  if (score < 40) {
    level = "low";
    recommendation = "장벽 점수가 낮아요. 세라마이드 + 판테놀 조합을 추가해 보세요.";
  } else if (score < 70) {
    level = "moderate";
    recommendation = "괜찮은 루틴이지만, 진정 성분을 보강하면 더 좋아질 수 있어요.";
  } else {
    level = "high";
    recommendation = null;
  }

  return {
    score,
    level,
    breakdown: {
      soothingTotal: baseScore,
      irritationTotal: 0,
      synergyBonus: variance,
      conflictPenalty: 0,
    },
    recommendation,
  };
}

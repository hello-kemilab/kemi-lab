import "server-only";

// ---------------------------------------------------------------------------
// Chemi-Check Engine
// pH 충돌 판정 + O/X 로직
// ---------------------------------------------------------------------------

export type ChemiCheckInput = {
  ingredientA: string;
  ingredientB: string;
};

export type ChemiCheckResult = {
  ingredientA: string;
  ingredientB: string;
  relation: "synergy" | "conflict" | "neutral" | "unknown";
  reason: string;
  phConflict: boolean;
  phRangeA: [number, number] | null;
  phRangeB: [number, number] | null;
};

// TODO: Replace with Supabase query against `interaction_rules` table.
// For now, uses a static rule book (엑셀 시트 1 기반).
const RULES: Record<string, { relation: ChemiCheckResult["relation"]; reason: string }> = {
  "retinol+vitamin c": {
    relation: "conflict",
    reason: "레티놀과 비타민C는 최적 pH 범위가 달라 동시 사용 시 자극이 심해질 수 있어요.",
  },
  "retinol+niacinamide": {
    relation: "synergy",
    reason: "나이아신아마이드가 레티놀의 자극을 완화하면서 톤 개선 효과를 높여줘요.",
  },
  "hyaluronic acid+ceramide": {
    relation: "synergy",
    reason: "히알루론산이 수분을 끌어오고 세라마이드가 장벽을 잠가주는 최고의 조합이에요.",
  },
  "aha+bha": {
    relation: "conflict",
    reason: "두 가지 산성 각질 제거제를 동시에 사용하면 과자극 위험이 있어요.",
  },
  "niacinamide+vitamin c": {
    relation: "neutral",
    reason: "예전에는 충돌로 알려졌지만, 최근 연구에서는 함께 사용해도 문제없다고 밝혀졌어요.",
  },
};

function makeKey(a: string, b: string): string {
  const sorted = [a, b].map((s) => s.trim().toLowerCase()).sort();
  return sorted.join("+");
}

export function checkChemistry(input: ChemiCheckInput): ChemiCheckResult {
  const key = makeKey(input.ingredientA, input.ingredientB);
  const rule = RULES[key];

  if (!rule) {
    return {
      ingredientA: input.ingredientA,
      ingredientB: input.ingredientB,
      relation: "unknown",
      reason: "아직 데이터가 없는 조합이에요. 추후 KEMI DB에서 보강될 예정이에요.",
      phConflict: false,
      phRangeA: null,
      phRangeB: null,
    };
  }

  return {
    ingredientA: input.ingredientA,
    ingredientB: input.ingredientB,
    relation: rule.relation,
    reason: rule.reason,
    phConflict: rule.relation === "conflict",
    phRangeA: null, // TODO: Supabase에서 pH 범위 조회
    phRangeB: null,
  };
}

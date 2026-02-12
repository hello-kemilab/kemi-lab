import "server-only";

// ---------------------------------------------------------------------------
// Layering Guide Engine
// 제형 무게 기준 바르는 순서 정렬 + K-Method 반환
// ---------------------------------------------------------------------------

export type LayeringInput = {
  productIds: string[];
};

export type LayeringStep = {
  step: number;
  productId: string;
  productName: string;
  textureWeight: number;
  kMethod: string | null;
  texture: {
    stickiness: number;
    absorptionSec: number;
    tingleLevel: number;
  } | null;
};

export type LayeringResult = {
  steps: LayeringStep[];
  conflicts: string[];
};

// TODO: Replace with Supabase queries against
// `products`, `texture_profiles`, `k_methods`, `devices`.
// For now, returns placeholder ordering by product ID index.
export function calculateLayeringOrder(input: LayeringInput): LayeringResult {
  const steps: LayeringStep[] = input.productIds.map((id, i) => ({
    step: i + 1,
    productId: id,
    productName: `Product ${id}`, // TODO: Supabase에서 제품명 조회
    textureWeight: i + 1,
    kMethod: null,
    texture: null,
  }));

  return {
    steps,
    conflicts: [],
  };
}

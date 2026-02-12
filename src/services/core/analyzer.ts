'use server';

import 'server-only';

/**
 * KEMI 핵심 로직(서버 전용)
 *
 * - 이 파일은 브라우저 번들에서 절대 사용되면 안 됩니다.
 * - 프론트엔드는 API Route 또는 Server Action을 통해 "결과값"만 받도록 구성하세요.
 *
 * NOTE:
 * - 점수 산출 공식은 향후 변경을 고려해 "가중치 맵 + 계산 함수" 구조로 최대한 읽기 쉽게 작성했습니다.
 */

export type IngredientInput = {
  ingredients: string[];
};

export type IngredientFinding = {
  ingredient: string;
  weight: number; // -100 ~ +100 (가중치)
  tags: string[];
  note: string;
};

export type IngredientAnalysisResult = {
  score: number; // 0~100 (요약 점수)
  findings: IngredientFinding[];
};

export type SkinQuizAnswers = Record<string, string | number | boolean | null>;

export type SkinQuizScoreResult = {
  score: number; // 0~100
  breakdown: Array<{ key: string; weight: number; value: unknown; note: string }>;
  tags: string[];
};

// -----------------------------
// 1) 성분 분석 (가중치 기반)
// -----------------------------

type IngredientRule = {
  /** 가중치: +는 긍정, -는 주의 */
  weight: number;
  tags: string[];
  note: string;
};

/**
 * TODO(KEMI): 실제 DB/룰로 교체
 * - key는 normalize된 성분명(소문자, 공백 정리)을 사용합니다.
 * - weight는 누적 합산되는 방식(기본).
 */
const INGREDIENT_RULES: Record<string, IngredientRule> = {
  niacinamide: { weight: +8, tags: ['benefit', 'barrier'], note: '톤/장벽 개선에 도움을 줄 수 있어요.' },
  'hyaluronic acid': { weight: +6, tags: ['benefit', 'hydration'], note: '보습에 도움을 줄 수 있어요.' },
  ceramide: { weight: +7, tags: ['benefit', 'barrier'], note: '장벽 유지에 도움을 줄 수 있어요.' },
  panthenol: { weight: +5, tags: ['benefit', 'soothing'], note: '진정/보습에 도움을 줄 수 있어요.' },

  fragrance: { weight: -10, tags: ['concern', 'sensitive'], note: '민감 피부에는 자극 요인이 될 수 있어요.' },
  'alcohol denat': { weight: -8, tags: ['concern', 'dry'], note: '건조/자극을 유발할 수 있어요.' },
  'salicylic acid': {
    weight: -4,
    tags: ['concern', 'exfoliation'],
    note: '각질/피지 케어에 도움될 수 있지만 민감 피부는 주의가 필요해요.',
  },
};

function normalizeIngredient(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * 성분 가중치 합산 → 0~100 점수로 정규화
 *
 * - base(기본값)에서 가중치 합(클램프)을 더한 뒤 0~100 범위로 제한합니다.
 * - 향후 공식 변경 시, 이 함수만 조정하면 됩니다.
 */
function normalizeToScore(base: number, totalWeight: number): number {
  // 합산 가중치가 너무 커지는 걸 방지
  const clamped = Math.max(-50, Math.min(50, totalWeight));
  const score = base + clamped;
  return Math.max(0, Math.min(100, score));
}

export async function analyzeIngredients(input: IngredientInput): Promise<IngredientAnalysisResult> {
  const findings: IngredientFinding[] = input.ingredients
    .map(normalizeIngredient)
    .filter(Boolean)
    .map((ingredient) => {
      const rule = INGREDIENT_RULES[ingredient];
      if (!rule) {
        return {
          ingredient,
          weight: 0,
          tags: ['unknown'],
          note: '데이터가 아직 없어요. (추후 KEMI 룰/DB로 보강 예정)',
        };
      }
      return { ingredient, weight: rule.weight, tags: rule.tags, note: rule.note };
    });

  const totalWeight = findings.reduce((sum, f) => sum + f.weight, 0);
  const score = normalizeToScore(70, totalWeight);

  return { score, findings };
}

// -----------------------------
// 2) 피부 퀴즈 점수 계산 (가중치 기반)
// -----------------------------

type QuizRule = {
  /** 응답을 점수 가중치로 변환 */
  toWeight: (value: unknown) => number;
  note: string;
  tags?: string[];
};

/**
 * TODO(KEMI): 실제 문항/가중치로 교체
 *
 * 규칙을 "문항 key → 변환함수" 형태로 두면,
 * 나중에 문항을 추가/수정해도 계산 로직을 거의 건드리지 않습니다.
 */
const QUIZ_RULES: Record<string, QuizRule> = {
  // 예: 0~5 (높을수록 건조) → -0 ~ -20
  dryness: {
    toWeight: (v) => {
      const n = Number(v);
      if (Number.isNaN(n)) return 0;
      return Math.round((Math.max(0, Math.min(5, n)) / 5) * -20);
    },
    note: '건조함 응답 반영',
    tags: ['dry'],
  },
  // 예: 0~5 (높을수록 유분) → -0 ~ -10
  oiliness: {
    toWeight: (v) => {
      const n = Number(v);
      if (Number.isNaN(n)) return 0;
      return Math.round((Math.max(0, Math.min(5, n)) / 5) * -10);
    },
    note: '유분감 응답 반영',
    tags: ['oily'],
  },
  // 예: 민감(true)면 -15
  sensitive: {
    toWeight: (v) => (v === true ? -15 : 0),
    note: '민감 피부 가중치',
    tags: ['sensitive'],
  },
};

export async function calculateQuizScore(answers: SkinQuizAnswers): Promise<SkinQuizScoreResult> {
  const breakdown: SkinQuizScoreResult['breakdown'] = [];
  const tags = new Set<string>();

  for (const [key, value] of Object.entries(answers)) {
    const rule = QUIZ_RULES[key];
    if (!rule) continue;

    const weight = rule.toWeight(value);
    breakdown.push({ key, weight, value, note: rule.note });
    (rule.tags ?? []).forEach((t) => tags.add(t));
  }

  const totalWeight = breakdown.reduce((sum, b) => sum + b.weight, 0);
  const score = normalizeToScore(85, totalWeight);

  return { score, breakdown, tags: Array.from(tags) };
}


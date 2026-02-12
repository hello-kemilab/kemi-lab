import "server-only";

// ---------------------------------------------------------------------------
// KEMI Recipes Engine
// 레시피 조회 + 시너지 검증
// ---------------------------------------------------------------------------

export type RecipeSummary = {
  id: string;
  title: string;
  description: string | null;
  skinConcernTags: string[];
  totalBarrierScore: number | null;
  purchaseCount: number;
};

export type RecipeDetail = RecipeSummary & {
  products: {
    stepOrder: number;
    productId: string;
    productName: string;
    brand: string;
    affiliateUrl: string | null;
  }[];
};

// TODO: Replace with Supabase queries against
// `recipes`, `recipe_products`, `products`, `affiliate_links`.
export function listRecipes(): RecipeSummary[] {
  // Placeholder: return empty until DB is seeded
  return [];
}

export function getRecipeById(id: string): RecipeDetail | null {
  void id;
  // TODO: Supabase query
  return null;
}

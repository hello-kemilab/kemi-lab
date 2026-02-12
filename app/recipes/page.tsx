import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KEMI Recipes — KEMI LAB",
  description: "과학적으로 검증된 K-뷰티 풀코스 레시피를 제공합니다.",
};

export default function RecipesPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">KEMI Recipes</h1>
        <p className="mt-2 text-[#6B7280]">
          클렌징부터 크림까지, 과학적으로 검증된 K-뷰티 풀코스 레시피.
        </p>
      </div>

      {/* TODO: Recipe list cards + MagicCartButton */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        Recipes 목록 (구현 예정 — DB 시딩 후 표시)
      </div>
    </div>
  );
}

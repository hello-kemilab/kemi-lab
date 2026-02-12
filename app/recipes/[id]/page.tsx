import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipe Detail — KEMI LAB",
};

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">Recipe Detail</h1>
        <p className="mt-2 text-[#6B7280]">Recipe ID: {id}</p>
      </div>

      {/* TODO: Full recipe with products, StepCards, MagicCartButton, SocialProof */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        레시피 상세 (구현 예정)
      </div>
    </div>
  );
}

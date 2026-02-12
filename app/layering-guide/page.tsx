import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layering Guide — KEMI LAB",
  description: "제형 무게 순서대로 최적의 바르는 순서를 알려줍니다.",
};

export default function LayeringGuidePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">Layering Guide</h1>
        <p className="mt-2 text-[#6B7280]">
          제품을 선택하면 제형 무게 순으로 최적의 바르는 순서를 정렬해 드려요.
        </p>
      </div>

      {/* TODO: Layering interactive form + StepCards */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        Layering Guide UI (구현 예정)
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemi-Check — KEMI LAB",
  description: "성분 궁합을 pH와 화학 기작으로 O/X 판정합니다.",
};

export default function ChemiCheckPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">Chemi-Check</h1>
        <p className="mt-2 text-[#6B7280]">
          두 가지 성분 또는 제품의 궁합을 과학적으로 확인하세요.
        </p>
      </div>

      {/* TODO: ChemiCheck interactive form */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        Chemi-Check UI (구현 예정)
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Barrier Score — KEMI LAB",
  description: "현재 루틴의 진정 점수를 0-100으로 수치화합니다.",
};

export default function BarrierScorePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">Barrier Score</h1>
        <p className="mt-2 text-[#6B7280]">
          사용 중인 제품을 입력하면 피부 장벽 점수를 계산해 드려요.
        </p>
      </div>

      {/* TODO: BarrierScore interactive form + ScoreGauge */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        Barrier Score UI (구현 예정)
      </div>
    </div>
  );
}

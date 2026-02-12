"use client";

interface PHConflictBarProps {
  rangeA: [number, number] | null;
  rangeB: [number, number] | null;
  labelA?: string;
  labelB?: string;
  className?: string;
}

function toPercent(ph: number): number {
  return (ph / 14) * 100;
}

export function PHConflictBar({
  rangeA,
  rangeB,
  labelA = "A",
  labelB = "B",
  className = "",
}: PHConflictBarProps) {
  if (!rangeA && !rangeB) {
    return (
      <p className={`text-sm text-[#6B7280] ${className}`}>
        pH 데이터가 아직 없어요.
      </p>
    );
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="relative h-6 w-full rounded-full bg-gradient-to-r from-[#D94F4F] via-[#e1c07c] to-[#4CAF50]">
        {rangeA && (
          <div
            className="absolute top-0 h-full rounded-full border-2 border-[#363E4F] bg-[#363E4F]/20"
            style={{
              left: `${toPercent(rangeA[0])}%`,
              width: `${toPercent(rangeA[1]) - toPercent(rangeA[0])}%`,
            }}
            title={`${labelA}: pH ${rangeA[0]}–${rangeA[1]}`}
          />
        )}
        {rangeB && (
          <div
            className="absolute top-0 h-full rounded-full border-2 border-[#e1c07c] bg-[#e1c07c]/30"
            style={{
              left: `${toPercent(rangeB[0])}%`,
              width: `${toPercent(rangeB[1]) - toPercent(rangeB[0])}%`,
            }}
            title={`${labelB}: pH ${rangeB[0]}–${rangeB[1]}`}
          />
        )}
      </div>
      <div className="flex justify-between text-xs text-[#6B7280]">
        <span>pH 0 (산성)</span>
        <span>pH 7 (중성)</span>
        <span>pH 14 (알칼리)</span>
      </div>
    </div>
  );
}

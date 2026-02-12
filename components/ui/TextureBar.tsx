"use client";

interface TextureBarProps {
  stickiness: number;
  absorptionSec: number;
  tingleLevel: number;
  className?: string;
}

function Dots({ filled, max = 5 }: { filled: number; max?: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`inline-block h-2.5 w-2.5 rounded-full ${i < filled ? "bg-[#363E4F]" : "bg-[#363E4F]/20"}`}
        />
      ))}
    </span>
  );
}

export function TextureBar({ stickiness, absorptionSec, tingleLevel, className = "" }: TextureBarProps) {
  return (
    <div className={`flex flex-wrap items-center gap-4 text-sm text-[#363E4F] ${className}`}>
      <span className="flex items-center gap-1.5">
        끈적임 <Dots filled={stickiness} /> ({stickiness}/5)
      </span>
      <span className="flex items-center gap-1.5">
        ⏱ 흡수 {absorptionSec}sec
      </span>
      <span className="flex items-center gap-1.5">
        따가움 Level {tingleLevel}
      </span>
    </div>
  );
}

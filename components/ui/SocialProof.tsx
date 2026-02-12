"use client";

interface SocialProofProps {
  count: number;
  className?: string;
}

export function SocialProof({ count, className = "" }: SocialProofProps) {
  const formatted = count.toLocaleString("en-US");

  return (
    <p className={`text-sm text-[#6B7280] ${className}`}>
      <span className="text-lg font-bold text-[#363E4F]">{formatted}</span>명이 이 레시피로 장벽을 회복했습니다
    </p>
  );
}

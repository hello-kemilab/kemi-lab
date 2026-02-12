"use client";

interface StepCardProps {
  step: number;
  productName: string;
  kMethod?: string | null;
  children?: React.ReactNode;
  className?: string;
}

export function StepCard({ step, productName, kMethod, children, className = "" }: StepCardProps) {
  return (
    <div className={`flex gap-4 rounded-2xl border border-[#363E4F]/10 bg-white p-5 ${className}`}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#363E4F] text-sm font-bold text-white">
        {step}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold text-[#363E4F]">{productName}</h3>
        {kMethod && (
          <p className="text-sm text-[#6B7280]">{kMethod}</p>
        )}
        {children}
      </div>
    </div>
  );
}

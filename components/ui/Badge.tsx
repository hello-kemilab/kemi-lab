"use client";

type Variant = "synergy" | "conflict" | "vegan" | "cruelty-free" | "neutral";

const variantStyles: Record<Variant, string> = {
  synergy: "bg-[#4CAF50]/10 text-[#4CAF50]",
  conflict: "bg-[#D94F4F]/10 text-[#D94F4F]",
  vegan: "bg-[#4CAF50]/10 text-[#4CAF50]",
  "cruelty-free": "bg-[#e1c07c]/20 text-[#b8973d]",
  neutral: "bg-[#6B7280]/10 text-[#6B7280]",
};

const labels: Record<Variant, string> = {
  synergy: "Synergy",
  conflict: "Conflict",
  vegan: "Vegan",
  "cruelty-free": "Cruelty-Free",
  neutral: "Neutral",
};

interface BadgeProps {
  variant: Variant;
  label?: string;
  className?: string;
}

export function Badge({ variant, label, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {label ?? labels[variant]}
    </span>
  );
}

"use client";

import { type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "gold";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#363E4F] text-white hover:bg-[#2a3140]",
  ghost:
    "border border-[#363E4F] text-[#363E4F] bg-transparent hover:bg-[#363E4F]/5",
  gold:
    "bg-[#e1c07c] text-[#363E4F] font-semibold hover:bg-[#d4af6a]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 h-12 text-sm transition-colors disabled:opacity-50 disabled:pointer-events-none ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}

"use client";

import { type HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ hoverable = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-[#363E4F]/10 bg-white p-6 ${hoverable ? "transition-colors hover:border-[#e1c07c]" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

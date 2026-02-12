"use client";

import { type InputHTMLAttributes } from "react";

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function SearchInput({ label, className = "", ...props }: SearchInputProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-[#363E4F]">{label}</label>
      )}
      <input
        type="search"
        className="h-12 w-full rounded-full border border-[#363E4F]/15 bg-white px-5 text-sm text-[#363E4F] placeholder:text-[#6B7280] outline-none transition-colors focus:border-[#e1c07c]"
        {...props}
      />
    </div>
  );
}

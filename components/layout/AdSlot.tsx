interface AdSlotProps {
  position: "infeed" | "sidebar";
  className?: string;
}

export function AdSlot({ position, className = "" }: AdSlotProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg border border-dashed border-[#363E4F]/10 bg-[#F6F2EF] text-xs text-[#6B7280] ${position === "sidebar" ? "min-h-[250px] w-full" : "h-24 w-full"} ${className}`}
      aria-label="Ad placeholder"
    >
      Ad Space
    </div>
  );
}

"use client";

interface MagicCartButtonProps {
  href: string;
  className?: string;
}

export function MagicCartButton({ href, className = "" }: MagicCartButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (href === "#") {
          e.preventDefault();
          return;
        }
        window.alert("KEMI 추천 조합으로 장바구니에 담깁니다");
      }}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#e1c07c] px-6 text-sm font-semibold text-[#363E4F] transition-colors hover:bg-[#d4af6a] ${className}`}
    >
      Add All to Cart
    </a>
  );
}

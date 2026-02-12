export function Footer() {
  return (
    <footer className="border-t border-[#363E4F]/10 bg-[#F6F2EF]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-[#6B7280] md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} KEMI LAB. All rights reserved.</p>
        <p className="italic">Don&apos;t Guess, Calculate.</p>
      </div>
    </footer>
  );
}

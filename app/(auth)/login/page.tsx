import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In — KEMI LAB",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-[#363E4F]/10 bg-white p-10">
        <h1 className="text-2xl font-bold text-[#363E4F]">Sign In</h1>
        <p className="text-center text-sm text-[#6B7280]">
          Google 계정으로 로그인하세요.
        </p>

        {/* TODO: Supabase Auth Google login button */}
        <button
          disabled
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#363E4F]/15 bg-white text-sm font-medium text-[#363E4F] transition-colors hover:bg-[#F6F2EF] disabled:opacity-50"
        >
          Continue with Google (준비 중)
        </button>
      </div>
    </div>
  );
}

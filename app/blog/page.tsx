import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — KEMI LAB",
  description: "성분 과학, K-뷰티 팁, 루틴 가이드 등 KEMI의 지식 콘텐츠.",
};

export default function BlogPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-[#363E4F]">Blog</h1>
        <p className="mt-2 text-[#6B7280]">
          성분 과학, K-뷰티 팁, 루틴 가이드 등 KEMI의 지식 콘텐츠.
        </p>
      </div>

      {/* TODO: Blog post list (SEO + AdSense용 콘텐츠) */}
      <div className="rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
        Blog 목록 (구현 예정)
      </div>
    </div>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog Post — KEMI LAB",
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="flex flex-col gap-8">
      <article className="max-w-2xl">
        <h1 className="text-3xl font-bold text-[#363E4F]">{slug}</h1>
        {/* TODO: Fetch blog content from Supabase or MDX */}
        <div className="mt-6 rounded-2xl border border-dashed border-[#363E4F]/20 bg-white p-12 text-center text-sm text-[#6B7280]">
          블로그 글 본문 (구현 예정)
        </div>
      </article>
    </div>
  );
}

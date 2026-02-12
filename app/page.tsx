import Link from "next/link";

const FEATURES = [
  {
    href: "/chemi-check",
    title: "Chemi-Check",
    description: "성분 궁합을 pH와 화학 기작으로 O/X 판정합니다.",
  },
  {
    href: "/barrier-score",
    title: "Barrier Score",
    description: "현재 루틴의 진정 점수를 0-100으로 수치화합니다.",
  },
  {
    href: "/layering-guide",
    title: "Layering Guide",
    description: "제형 무게 순서대로 최적의 바르는 순서를 알려줍니다.",
  },
  {
    href: "/recipes",
    title: "KEMI Recipes",
    description: "과학적으로 검증된 K-뷰티 풀코스 레시피를 제공합니다.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-16 py-16">
      <section className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-[#363E4F] sm:text-5xl">
          Don&apos;t Guess, Calculate.
        </h1>
        <p className="text-lg leading-8 text-[#6B7280]">
          KEMI는 AI 기반 화장품 성분 분석 서비스입니다.
          <br />
          pH 충돌 판정부터 레이어링 가이드까지, 과학적 근거로 답합니다.
        </p>
        <Link
          href="/chemi-check"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#e1c07c] px-8 text-sm font-semibold text-[#363E4F] transition-colors hover:bg-[#d4af6a]"
        >
          성분 궁합 확인하기
        </Link>
      </section>

      <section className="grid w-full max-w-4xl gap-6 sm:grid-cols-2">
        {FEATURES.map(({ href, title, description }) => (
          <Link
            key={href}
            href={href}
            className="rounded-2xl border border-[#363E4F]/10 bg-white p-6 transition-colors hover:border-[#e1c07c]"
          >
            <h2 className="mb-2 text-lg font-semibold text-[#363E4F]">{title}</h2>
            <p className="text-sm leading-6 text-[#6B7280]">{description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}

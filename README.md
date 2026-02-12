This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Security & architecture (KEMI)

KEMI의 **핵심 로직(성분 분석, 피부 퀴즈 점수 계산)** 은 유저(브라우저)에게 노출되지 않도록 **서버에서만 실행**합니다.

- **Server-only core**: `server/kemi/*`
  - 이 폴더의 파일은 `import "server-only";` 를 사용해 **클라이언트 번들에서 import가 불가능**하도록 막습니다.
- **접근 경로**
  - **API Routes**: `app/api/kemi/*/route.ts`
  - **Server Actions**: `app/actions/kemi.ts`

즉, UI(클라이언트)는 필요 시 API를 호출하거나(Server Actions를 통해) 결과만 받아 사용하고, 핵심 알고리즘/룰은 서버 내부에만 존재합니다.

## Environment variables (.env)

민감한 키 값은 코드에 하드코딩하지 않고 **`.env.local`** 로 관리합니다.

1) 예시 파일 복사

```bash
cp .env.example .env.local
```

2) `.env.local` 값 채우기

- Upstash(서버 전용): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
- Supabase(클라이언트 공개): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Supabase(서버 전용 비밀키): `SUPABASE_SERVICE_ROLE_KEY` (**절대 NEXT_PUBLIC_ 붙이지 말 것**)

`server/env.ts` 에서 env 형식을 검증하고(실패 시 즉시 에러), 기능 모듈에서 필요한 키는 `require*()` 형태로 강제합니다.

## License

이 저장소는 `LICENSE`에 명시된 조건에 따라 **무단 사용 및 상업적 사용이 금지**됩니다.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

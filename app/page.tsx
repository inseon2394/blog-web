import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-start justify-center gap-10 py-16 px-6 bg-white dark:bg-black">
        {/* 로고 영역 */}
        <div className="flex items-center gap-3">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={80}
            height={16}
            priority
          />
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            inseon.dev · 개인 블로그
          </span>
        </div>

        {/* 소개 문구 */}
        <section className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-black dark:text-zinc-50">
            Next.js + Ubuntu + Nginx로 만드는
            <br />
            나만의 개발 블로그
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            이 블로그에서는 서버 인프라, 웹 개발, 사이드 프로젝트 진행 상황을
            정리할 예정입니다. 아래 버튼을 눌러 최신 글들을 확인해 보세요.
          </p>
        </section>

        {/* 액션 버튼 */}
        <section className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            href="/blog"
            className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
          >
            블로그 글 보러가기
          </a>
          <a
            href="https://nextjs.org/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center rounded-full border border-black/[.08] px-6 text-sm font-medium text-zinc-800 transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:text-zinc-100 dark:hover:bg-[#1a1a1a]"
          >
            Next.js 공부하러 가기
          </a>
        </section>
      </main>
    </div>
  );
}

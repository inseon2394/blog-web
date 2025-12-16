import { notFound } from "next/navigation";

const posts = {
  "first-post": {
    title: "첫 글: 블로그 세팅 정리",
    content: `
Next.js로 블로그를 만들고, 3333 포트에서 실행한 뒤
Nginx 리버스 프록시로 외부에서 접속 가능하게 구성했습니다.
`,
  },
  "second-post": {
    title: "둘째 글: 앞으로의 계획",
    content: `
이 블로그에서는 개발 공부 기록, 인프라 세팅, 사이드 프로젝트 진행 상황 등을 정리할 예정입니다.
`,
  },
};

type PageProps = {
  params: { slug: string };
};

export default function BlogPostPage({ params }: PageProps) {
  const post = posts[params.slug as keyof typeof posts];

  if (!post) {
    notFound();
  }

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
      <h1>{post.title}</h1>
      <pre style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{post.content}</pre>
    </main>
  );
}

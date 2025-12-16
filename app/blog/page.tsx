const posts = [
  { slug: "first-post", title: "첫 글: 블로그 세팅 정리", summary: "Next.js + Nginx로 블로그 서버를 세팅한 과정." },
  { slug: "second-post", title: "둘째 글: 앞으로의 계획", summary: "개발 공부, 프로젝트 계획 등을 정리하는 포스트." },
];

export default function BlogListPage() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
      <h1>블로그 글 목록</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} style={{ marginBottom: "16px" }}>
            <a href={`/blog/${post.slug}`} style={{ fontSize: "18px", fontWeight: 600 }}>
              {post.title}
            </a>
            <p style={{ margin: "4px 0 0" }}>{post.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

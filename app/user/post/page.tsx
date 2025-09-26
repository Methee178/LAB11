import Link from "next/link";
import { getPosts, Post } from "@/lib/api";

export default async function PostsPage() {
  const posts: Post[] = await getPosts();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>📄 All Posts</h1>
      <ul>
        {posts.slice(0, 10).map((p) => (
          <li key={p.id} style={{ marginBottom: "1rem" }}>
            <Link href={`/user/post/${p.id}`}>
              <h3>{p.title}</h3>
            </Link>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

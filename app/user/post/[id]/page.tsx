import { getPostById } from "@/lib/api";
import Comments from "./comments";

type Props = { params: { id: string } };

export default async function PostPage({ params }: Props) {
  const post = await getPostById(Number(params.id));

  return (
    <main style={{ padding: "2rem" }}>
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      <h2 style={{ marginTop: "2rem" }}>💬 Comments</h2>
      <Comments postId={post.id} />
    </main>
  );
}

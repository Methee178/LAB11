"use client";

import { useEffect, useState } from "react";
import { getCommentsByPostId, Comment } from "@/lib/api";

type Props = { postId: number };

export default function Comments({ postId }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCommentsByPostId(postId)
      .then((data) => setComments(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [postId]);

  if (loading) return <p>⏳ Loading comments...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <ul style={{ marginTop: "1rem" }}>
      {comments.map((c) => (
        <li
          key={c.id}
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <strong>{c.name}</strong> <em>({c.email})</em>
          <p>{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

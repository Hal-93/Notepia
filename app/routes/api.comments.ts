import type { LoaderFunction, ActionFunction } from "react-router";
import { requireUserId } from "~/session.server";
import { createComment, getCommentsByMemo, deleteComment } from "~/models/comment.server";

export const loader: LoaderFunction = async ({ request }) => {
  await requireUserId(request);
  const url = new URL(request.url);
  const memoId = url.searchParams.get("memoId");
  if (!memoId) {
    return Response.json({ comments: [] });
  }
  const comments = await getCommentsByMemo(memoId);
  return Response.json({ comments });
};

export const action: ActionFunction = async ({ request }) => {
  if (request.method === "DELETE") {
    const { commentId } = await request.json();
    if (typeof commentId !== "string") {
      return Response.json({ error: "Invalid payload" }, { status: 400 });
    }
    await deleteComment(commentId);
    return Response.json({ success: true });
  }
  const authorId = await requireUserId(request);
  const { memoId, content } = await request.json();
  if (typeof memoId !== "string" || typeof content !== "string") {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }
  try {
    const comment = await createComment(memoId, authorId, content);
    return Response.json({ comment });
  } catch (error: unknown) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
};
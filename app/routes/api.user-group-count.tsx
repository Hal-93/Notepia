import type { LoaderFunction } from "react-router";
import { getUserGroupCount } from "~/models/group.server";

export const loader: LoaderFunction = async ({ request }) => {
  const url = new URL(request.url);
  const userId = url.searchParams.get("userId");
  if (!userId) {
    return Response.json({ error: "Missing userId" }, { status: 400 });
  }
  try {
    const count = await getUserGroupCount(userId);
    return Response.json({ count });
  } catch {
    return Response.json({ error: "Failed to retrieve group count" }, { status: 500 });
  }
};
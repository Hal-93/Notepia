import type { LoaderFunction } from "react-router";
import { requireUserId } from "~/session.server";
import { getAllFriend } from "~/models/friend.server";

export const loader: LoaderFunction = async ({ request }) => {
  const userId = await requireUserId(request);
  const friends = await getAllFriend(userId);
  const friendIds = friends.map((f) => f.toId);
  return Response.json({ friendIds });
};
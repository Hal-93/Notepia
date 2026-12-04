import type { LoaderFunctionArgs } from "react-router";
import { searchUsersByUuid } from "~/models/user.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const uuid = url.searchParams.get("uuid") || "";

  const users = await searchUsersByUuid(uuid);
  return Response.json({ users });
};
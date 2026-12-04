import type { Role } from "@prisma/client";
import type { ActionFunction } from "react-router";
import { requireUserId } from "~/session.server";
import { updateUserRoleInGroup, removeUserFromGroup } from "~/models/group.server";
import { addUserToGroup } from "~/models/group.server";

export const action: ActionFunction = async ({ request }) => {
  const userId = await requireUserId(request);
  const body = await request.json();
  const { groupId, targetUserId, newRole, intent } = body as {
    groupId: string;
    targetUserId: string;
    newRole?: string;
    intent?: "updateRole" | "kick" | "add";
  };

  if (
    typeof groupId !== "string" ||
    typeof targetUserId !== "string" ||
    (intent !== "kick" && intent !== "updateRole" && intent !== "add" && intent !== undefined)
  ) {
    return Response.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (intent === "updateRole" || intent === undefined) {
    if (typeof newRole !== "string") {
      return Response.json({ error: "newRole is required for update" }, { status: 400 });
    }
  }

  try {
    if (intent === "kick") {
      await removeUserFromGroup(groupId, targetUserId);
    } else if (intent === "add") {
      await addUserToGroup(groupId, targetUserId);
    } else {
      await updateUserRoleInGroup(groupId, userId, targetUserId, newRole as Role);
    }
    return Response.json({ success: true });
  } catch (error: unknown) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 403 }
    );
  }
};
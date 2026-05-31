import { internalMutation } from "../_generated/server";
import { v } from "convex/values";

const SESSION_TTL_MS = 1000 * 60 * 60 * 24;

export const refresh = internalMutation({
  args: {
    contactSessionId: v.id("contactSessions"),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.contactSessionId);

    if (!session || session.expiresAt < Date.now()) {
      return;
    }

    await ctx.db.patch(args.contactSessionId, {
      expiresAt: Date.now() + SESSION_TTL_MS,
    });
  },
});

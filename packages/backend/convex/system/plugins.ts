import { v } from "convex/values";
import { internalQuery } from "../_generated/server";

export const getByOrganizationIdAndService = internalQuery({
    args: {
      organizationId: v.string(),
      service: v.union(v.literal("vapi")),
    },
    handler: async (ctx, args) => {
      return await ctx.db
        .query("plugins")
        .withIndex("by_organization_id_and_service", (q) => 
          q.eq("organizationId", args.organizationId).eq("service", args.service),
        )
        .unique();
    },
  });
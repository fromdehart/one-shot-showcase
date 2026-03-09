import { internalMutation, query } from "./_generated/server";
import { v } from "convex/values";
import { Id } from "./_generated/dataModel";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const docs = await ctx.db
      .query("projects")
      .withIndex("by_launchDate")
      .order("desc")
      .take(100);

    const urls = await Promise.all(
      docs.map((doc) => ctx.storage.getUrl(doc.thumbnailStorageId))
    );

    return docs.map((doc, i) => ({ ...doc, thumbnailUrl: urls[i] }));
  },
});

export const insert = internalMutation({
  args: {
    name: v.string(),
    description: v.string(),
    url: v.string(),
    launchDate: v.string(),
    thumbnailStorageId: v.id("_storage"),
    videoEmbedCode: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<Id<"projects">> => {
    return await ctx.db.insert("projects", args);
  },
});

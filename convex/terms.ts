import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getTerms = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("terms").collect();
  },
});

export const addTerm = mutation({
  args: {
    term: v.string(),
    definition: v.string(),
    example: v.string(),
    category: v.string(),
    enterpriseContext: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // In a real app, validate user is admin here
    await ctx.db.insert("terms", {
        term: args.term,
        definition: args.definition,
        example: args.example,
        category: args.category as any,
        enterpriseContext: args.enterpriseContext,
        difficulty: "Intermediate"
    });
  },
});

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  terms: defineTable({
    term: v.string(),
    definition: v.string(),
    example: v.string(),
    category: v.union(
      v.literal("DevOps"),
      v.literal("Cloud"),
      v.literal("AI/ML"),
      v.literal("Backend"),
      v.literal("Architecture"),
      v.literal("Security"),
      v.literal("Frontend"),
      v.literal("General")
    ),
    enterpriseContext: v.optional(v.string()),
    difficulty: v.optional(v.union(v.literal("Beginner"), v.literal("Intermediate"), v.literal("Advanced"))),
  }),
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  }).index("by_token", ["tokenIdentifier"]),
});

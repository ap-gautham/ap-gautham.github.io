import { defineCollection } from "astro:content";

// No content collections are in use — pages live under src/pages/. Add a
// collection here if you ever want markdown-driven posts back.
export const collections = {} as Record<string, ReturnType<typeof defineCollection>>;

import { defineCollection, z } from "astro:content"

const projects = defineCollection({
    schema: z.object({
        title: z.string(),
        description: z.string(),
        img: z.string().nullable(),
        banner: z.string().nullable(),
        url: z.string().nullable(),
        repo: z.string().nullable(),
        tech: z.string().optional(),
        favorite: z.boolean().default(false),
    })
});

export const collections = { projects }

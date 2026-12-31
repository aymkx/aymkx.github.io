import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog"> & { date: string; slug: string };

export const getPosts = async (): Promise<Post[]> =>
  (await getCollection("blog"))
    .map((entry) => {
      const [, date, slug] = entry.id.match(/^(\d{4}-\d{2}-\d{2})\/([^/]+)$/) ?? [];
      if (!date || !slug) throw new Error(`Invalid blog post path: ${entry.id}`);
      return { ...entry, date, slug };
    })
    .sort((a, b) => b.id.localeCompare(a.id));

export const postUrl = ({ id }: Post) => `/blog/${id}/`;

export const tagUrl = (tag: string) => `/blog/tags/${tag}/`;

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

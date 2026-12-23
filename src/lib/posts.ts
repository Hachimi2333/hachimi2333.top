// Copyright (c) 2026 Hachimi2333
import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface YearGroup {
  year: string;
  posts: PostEntry[];
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const entries = await getCollection('posts', ({ data }) => !data.draft);

  return entries.sort((a, b) => {
    const dateA = formatDate(a.data.published);
    const dateB = formatDate(b.data.published);
    if (dateA !== dateB) {
      return dateA > dateB ? -1 : 1;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
}

export function groupPostsByYear(posts: PostEntry[]): YearGroup[] {
  const groups: YearGroup[] = [];

  for (const post of posts) {
    const year = formatDate(post.data.published).slice(0, 4);
    const current = groups[groups.length - 1];
    if (!current || current.year !== year) {
      groups.push({ year, posts: [post] });
    } else {
      current.posts.push(post);
    }
  }

  return groups;
}

import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Text before `<!-- end -->`, or the first paragraph, used as an excerpt. */
export function excerpt(post: Post): string {
  if (post.data.description) return post.data.description;
  const body = post.body ?? '';
  const head = body.includes('<!-- end -->')
    ? body.split('<!-- end -->')[0]!
    : body.split(/\n\s*\n/)[0]!;
  return head.replace(/[#*_`>\[\]]/g, '').trim();
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

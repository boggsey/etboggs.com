import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { excerpt, getPosts } from '@/lib/posts';
import { site } from '@/site.config';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: site.title,
    description: site.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: excerpt(post),
      link: `/posts/${post.id}/`,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}

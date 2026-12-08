import { getAllPosts } from '@/lib/posts';
import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site';
import { getNotes } from '@/lib/notes';

// Built once at deploy from the files in app/posts; nothing here changes per request.
export const dynamic = 'force-static';

export async function GET() {
  const posts = await getAllPosts();

  const markdown = `# Sitemap

## About This Site

Ben Stewart's blog: field reports on leading engineering teams through AI. ${SITE_DESCRIPTION}

## Main Pages

- [Home](${SITE_URL}/) - The newest entry and every entry by chapter
- [Posts](${SITE_URL}/posts) - Every post by date, newest first
- [Bio](${SITE_URL}/bio) - About Ben, why the cone, career timeline and a short bio for organisers
- [Speaking](${SITE_URL}/speaking) - Talks, podcasts, videos and articles
${getNotes().length ? `- [Notes](${SITE_URL}/notes) - Shorter thoughts from X, newest first\n` : ''}
## Blog Posts

${posts.map((post) => `- [${post.title}](${SITE_URL}/posts/${post.slug})${post.date ? ` (${post.date})` : ''}${post.description ? ` - ${post.description}` : ''}`).join('\n')}

## Contact

- Email: ben@benstewart.ai
- GitHub: [ibenstewart](https://github.com/ibenstewart)
`;

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}

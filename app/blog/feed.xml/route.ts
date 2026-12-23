import { posts } from "../posts";

export const dynamic = "force-static";

const base = "https://dhyeysanghvi.com/blog";
const xml = (s: string) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

export function GET() {
  const items = posts.map(post => {
    const url = base + "/" + post.slug;
    return `<item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <category>${xml(post.category)}</category>
      <description>${xml(post.summary)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`;
  }).join("\n");
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Engineering notes by Dhyey Sanghvi</title>
    <link>${base}</link>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Engineering notes on cloud security, data reliability and AI agents.</description>
    <language>en-US</language>
    ${items}
  </channel>
</rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { posts, formatDate } from "./posts";
import { Cover } from "./Cover";
import { Library } from "./Reading";
import styles from "./writing.module.css";

const title = "Engineering notes | Dhyey Sanghvi";
const url = "https://dhyeysanghvi.com/blog";
const description =
  "Notes from building cloud security tools, testing audit pipelines and controlling what AI agents can change.";

const images = [{ url: url + "/index.png", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, types: { "application/rss+xml": url + "/feed.xml" } },
  openGraph: { images, title, description, url, type: "website" },
  twitter: { images, title, description, card: "summary_large_image" }
};

export default function BlogIndex() {
  return (
    <main id="content" className="page-shell">
      <PageIntro eyebrow="Blog" title="Engineering notes" description={description} />
      <Library categories={posts.map(post => post.category)}>
        {posts.map(post => (
          <li key={post.slug}>
            <Link className={styles.entry} href={`/blog/${post.slug}`}>
              <div className={styles.cover}><Cover project={post.project} decorative /></div>
              <div>
                <div className={styles.meta}>
                <span className="eyebrow">{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.minutes} min read</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </div>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </Library>
    </main>
  );
}

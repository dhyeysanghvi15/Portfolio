import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { posts, formatDate } from "./posts";
import styles from "./writing.module.css";

const title = "Engineering notes | Dhyey Sanghvi";
const url = "https://dhyeysanghvi.com/blog";
const description =
  "Notes from building cloud security tools, testing audit pipelines and controlling what AI agents can change.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
  twitter: { title, description, card: "summary" }
};

export default function BlogIndex() {
  return (
    <main id="content" className="page-shell">
      <PageIntro eyebrow="Blog" title="Engineering notes" description={description} />
      <ul className={styles.index}>
        {posts.map(post => (
          <li key={post.slug}>
            <Link className={styles.entry} href={`/blog/${post.slug}`}>
              <div className={styles.meta}>
                <span className="eyebrow">{post.category}</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.minutes} min read</span>
              </div>
              <div>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </div>
              <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

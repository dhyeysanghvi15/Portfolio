import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, formatDate } from "../posts";
import { Cover } from "../Cover";
import { Progress } from "../Reading";
import { Example } from "../Example";
import styles from "../writing.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find(item => item.slug === slug);
  if (!post) return {};
  const title = `${post.title} | Dhyey Sanghvi`;
  const description = post.summary;
  const url = `https://dhyeysanghvi.com/blog/${post.slug}`;
  const images = [{ url: url + ".png", width: 1200, height: 630, alt: title }];
  return {
    title,
    description,
    authors: [{ name: "Dhyey Sanghvi" }],
    alternates: { canonical: url, types: { "application/rss+xml": "https://dhyeysanghvi.com/blog/feed.xml" } },
    openGraph: { images, title, description, url, type: "article", publishedTime: post.date },
    twitter: { images, card: "summary_large_image", title, description }
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const index = posts.findIndex(item => item.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <main id="content" className="page-shell">
      <article className={styles.article}>
        <Progress />
        <Link className="text-link" href="/blog">← Engineering notes</Link>
        <header>
          <p className="eyebrow">{post.category} · {post.name}</p>
          <h1>{post.title}</h1>
          <div className={styles.byline}>
            <span>Dhyey Sanghvi</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
            <a className="text-link" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://dhyeysanghvi.com/blog/" + post.slug)}`} target="_blank" rel="noopener noreferrer">Share on LinkedIn →</a>
          </div>
        </header>
        <div className={styles.hero}><Cover project={post.project} /></div>
        <p className={styles.lede}>{post.intro}</p>
        <table className={styles.comparison}>
          <caption>{post.figure.caption}</caption>
          <thead>
            <tr>{post.figure.columns.map(cell => <th scope="col" key={cell}>{cell}</th>)}</tr>
          </thead>
          <tbody>
            {post.figure.rows.map(([label, input, outcome]) => (
              <tr key={input + label}>
                <th scope="row">{label}</th>
                <td>{input}</td>
                <td>{outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {post.sections.map(({ heading, paragraphs }, i) => (
          <section className={styles.section} key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
            {i === (post.name === "Gatehouse" ? 1 : 0) && <Example project={post.project} />}
          </section>
        ))}
        <section className={styles.exercise}>
          <h2>Try it in {post.name}</h2>
          <p>{post.experiment}</p>
          <ul>
            <li><Link href={`/projects/${post.project}#walkthrough`}>Watch the {post.name} walkthrough · 20 seconds →</Link></li>
            {post.sources.map(source => (
              <li key={source.url}>
                <a href={source.url}>{source.label} <span aria-hidden="true">→</span></a>
              </li>
            ))}
          </ul>
        </section>
        <Link className="text-link" href={`/projects/${post.project}`}>See the {post.name} case study →</Link>
        <nav aria-label="More engineering notes" className={styles.more}>
          <span className="eyebrow">Read next</span>
          <Link href={`/blog/${next.slug}`}>{next.title} <span aria-hidden="true">→</span></Link>
        </nav>
      </article>
    </main>
  );
}

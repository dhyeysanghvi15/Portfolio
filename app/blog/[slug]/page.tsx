import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, formatDate } from "../posts";
import styles from "../writing.module.css";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = posts.find(item => item.slug === params.slug);
  if (!post) return {};
  const title = `${post.title} | Dhyey Sanghvi`;
  const description = post.summary;
  const url = `https://dhyeysanghvi.com/blog/${post.slug}`;
  return {
    title,
    description,
    authors: [{ name: "Dhyey Sanghvi" }],
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", publishedTime: post.date },
    twitter: { card: "summary", title, description }
  };
}

export default function Article({ params }: Props) {
  const index = posts.findIndex(item => item.slug === params.slug);
  if (index === -1) notFound();
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];

  return (
    <main id="content" className="page-shell">
      <article className={styles.article}>
        <Link className="text-link" href="/blog">← Engineering notes</Link>
        <header>
          <p className="eyebrow">{post.category} · {post.name}</p>
          <h1>{post.title}</h1>
          <div className={styles.byline}>
            <span>Dhyey Sanghvi</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.minutes} min read</span>
          </div>
        </header>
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
        {post.sections.map(({ heading, paragraphs }) => (
          <section className={styles.section} key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
          </section>
        ))}
        <section className={styles.exercise}>
          <h2>Try it in {post.name}</h2>
          <p>{post.experiment}</p>
          <ul>
            {post.sources.map(source => (
              <li key={source.url}>
                <a href={source.url}>{source.label} <span aria-hidden="true">↗</span></a>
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

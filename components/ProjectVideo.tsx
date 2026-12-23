import Link from "next/link";
import { posts } from "@/app/blog/posts";
import styles from "./ProjectVideo.module.css";

const films = [
  {
    slug: "aegis-cloud",
    title: "Aegis",
    heading: "What limits the response plan?",
    text: "Six actions use all 20 engineering days. Adding $10,000 to the budget leaves the plan unchanged. Resetting the budget and adding one engineering day raises the modeled 30-day value by $11,128.37."
  },
  {
    slug: "relay-telemetry",
    title: "Relay",
    heading: "Watch a worker recover from an outage",
    text: "The producer keeps sending events during a 16-second outage. The backlog peaks at 7,933 IDs. At 00:32 on the simulation clock, the worker restarts. It catches up at 00:46. All 29,680 simulated events reach storage."
  },
  {
    slug: "gatehouse-mcp",
    title: "Gatehouse",
    heading: "Can a retry issue the same credit twice?",
    text: "A $125 request exceeds the $50 automatic limit. A senior reviewer approves it, leaving a $355 balance. After a lost response, the agent retries with the same request ID. The saved result returns and the balance stays at $355."
  }
];

export function VideoLink({ slug }: { slug?: string }) {
  const film = films.find(item => item.slug === slug);
  if (!film) return null;
  return (
    <Link href={`/projects/${film.slug}#walkthrough`} className={styles.jump}
      aria-label={`Watch the ${film.title} video, 20 seconds`}>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <path d="M2 1v10l9-5z" />
      </svg>
      Video · 0:20
    </Link>
  );
}

export function ProjectVideo({ slug }: { slug: string }) {
  const film = films.find(item => item.slug === slug);
  if (!film) return null;
  const article = posts.find(post => post.project === slug);
  const path = `/demos/${slug}`;
  return (
    <section className={styles.section} id="walkthrough" aria-labelledby="film-title">
      <div className={styles.heading}>
        <span className="eyebrow">Video walkthrough · 20 seconds</span>
        <h2 id="film-title">{film.heading}</h2>
      </div>
      <video aria-label={`${film.title} demo with on-screen explanations`} controls playsInline
        preload="none" poster={path + ".jpg"} width="1216" height="684">
        <source src={path + ".mp4"} type="video/mp4" />
        <track kind="captions" label="English" srcLang="en" src={path + ".vtt"} />
        <a href={path + ".mp4"}>Open the video</a>
      </video>
      <div className={styles.info}>
        <details>
          <summary>Read the transcript</summary>
          <p>{film.text}</p>
        </details>
        <a href={path + ".mp4"} className="text-link">Open MP4 ↗</a>
      </div>
      {article && (
        <Link className={styles.article} href={`/blog/${article.slug}`}>
          <span className="eyebrow">Related article</span>
          <strong>{article.title} <span aria-hidden="true">→</span></strong>
        </Link>
      )}
    </section>
  );
}

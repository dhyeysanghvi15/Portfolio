"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./writing.module.css";

export function Library({ categories, children }: {
  categories: string[];
  children: ReactNode[];
}) {
  const [category, setCategory] = useState("All");
  return (
    <>
      <div className={styles.tools}>
        <div className={styles.filters} role="group" aria-label="Filter articles by topic">
          {["All", ...Array.from(new Set(categories))].map(label => (
            <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
        </div>
        <a className={styles.feed} href="/blog/feed.xml">RSS feed →</a>
      </div>
      <ul className={styles.index}>
        {children.filter((_,i) => category === "All" || categories[i] === category)}
      </ul>
    </>
  );
}

export function Progress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = ref.current;
    const article = bar?.closest("article");
    if (!bar || !article) return;
    const update = () => {
      const box = article.getBoundingClientRect();
      const length = box.height - window.innerHeight;
      const portion = length <= 0 ? 1 : Math.max(0, Math.min(1, -box.top / length));
      bar.style.transform = `scaleX(${portion})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div ref={ref} className={styles.progress} aria-hidden="true" />;
}

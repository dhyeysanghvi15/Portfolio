import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <div>
          <Link href="/" className="footer-name">Dhyey Sanghvi<span>.</span></Link>
          <p>Cloud security and backend engineering</p>
        </div>
        <div className="footer-links">
          <Link href="/#about">About me</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/resume">Résumé</Link>
          <a href={profile.contact.linkedin}>LinkedIn</a>
          <a href={profile.contact.github}>GitHub</a>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="copyright flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Dhyey Sanghvi</span>
          <details className="max-w-prose">
            <summary className="cursor-pointer">Visitor privacy</summary>
            <p>I use Vercel Web Analytics to see which pages people visit and where traffic comes from.
              The site strips query strings and fragments from page URLs before sending them and
              skips analytics when Do Not Track or Global Privacy Control is enabled.</p>
          </details>
        </div>
      </div>
    </footer>
  );
}

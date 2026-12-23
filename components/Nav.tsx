"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  ["/", "Overview"], ["/experience", "Experience"], ["/projects", "Projects"],
  ["/blog", "Blog"], ["/skills", "Skills"], ["/education", "Education"],
  ["/contact", "Contact"], ["/resume", "Résumé"]
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <div className="nav-shell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">ds<span>.</span></span>
          <span>Dhyey Sanghvi<small>Cloud security &amp; backend engineering</small></span>
        </Link>
        <button className="menu-toggle" ref={trigger} aria-expanded={open}
          aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Menu"}
        </button>
        <nav id="primary-navigation" aria-label="Primary navigation" className={open ? "navigation is-open" : "navigation"}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className={href === "/resume" ? "nav-resume" : undefined}
              aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

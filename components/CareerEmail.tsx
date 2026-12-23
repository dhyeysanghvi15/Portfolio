"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Career.module.css";

export function CareerEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const address = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email address copied.");
    } catch {
      const selection = window.getSelection();
      if (address.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setStatus("Copy unavailable. Please copy the address above manually.");
    }
  }

  return (
    <>
      <a className={styles.address} href={"mailto:" + email} ref={address}>{email}</a>
      <div className={styles.actions}>
        <a className="button-primary" href={"mailto:" + email}>
          Send email <span aria-hidden="true">→</span>
        </a>
        <button type="button" className="button-secondary" onClick={copyAddress}>
          Copy email
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="7" y="7" width="10" height="10" rx="2" />
            <path d="M4 13H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1" />
          </svg>
        </button>
      </div>
      <p role="status" className={styles.status}>{status}</p>
    </>
  );
}

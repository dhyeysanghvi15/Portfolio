"use client";

import { useState, type CSSProperties } from "react";
import styles from "./ProjectGraphics.module.css";

// Pending IDs at seconds 15–46 of the outage trace in relay-telemetry/web/traces.json.
const pending = [
  0, 531, 1018, 1466, 2017, 2506, 3062, 3527, 4051, 4501, 4895,
  5396, 5858, 6419, 6912, 7468, 7933, 7410, 6817, 6174, 5639, 5064,
  4583, 4029, 3535, 2950, 2431, 1848, 1218, 698, 135, 0
];
const peak = Math.max(...pending);
const trace = pending.map((n, i) => `${i * 10},${Math.round(56 - n / peak * 51)}`);

export function PipelineGraphic() {
  const [recovered, setRecovered] = useState(false);
  return (
    <figure className={`${styles.panel} ${styles.pipeline}`} data-recovered={recovered}>
      <figcaption>Consumer outage <span>Simulation</span></figcaption>
      <div className={styles.readout} role="status">
        <span><b>{recovered ? "0" : "7,933"}</b> pending IDs</span>
        <span>{recovered ? "00:46" : "00:31"}</span>
      </div>
      <svg className={styles.trace} viewBox="-5 0 320 63" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M0 5h310M0 30h310M0 56h310" stroke="#ffffff38" strokeDasharray="3 5" />
        <polygon points={trace.join(" ")} fill="#87ddcf" fillOpacity=".07" />
        <polyline points={trace.slice(0,17).join(" ")} stroke="#f5b576" strokeWidth="2.5" />
        <polyline points={trace.slice(16).join(" ")} stroke="#8ce3d0" strokeOpacity=".5" strokeWidth="2" strokeDasharray="4 3" />
        <g className={styles.recovery}>
          <polyline points={trace.slice(16).join(" ")} stroke="#8ce3d0" strokeWidth="2.5" />
          <circle cx="310" cy="56" r="4.5" fill="#8ce3d0" />
        </g>
        <circle cx="160" cy="5" r="4.5" fill="#f5b576" />
      </svg>
      <div className={styles.controls}>
        <span className={styles.worker}>
          <i aria-hidden="true" /> {recovered ? "Caught up" : "Worker paused"}
        </span>
        <button type="button" onClick={() => setRecovered(!recovered)}>
          {recovered ? "Reset" : "Resume worker"}
        </button>
      </div>
    </figure>
  );
}

const stages = [
  { label: "Agent", icon: <path d="M3 5h18v14H3zM7 10l2 2-2 2m5 0h4" /> },
  { label: "Review", icon: <path d="m12 2 9 4v5c0 5-4 9-9 11-5-2-9-6-9-11V6zM8 11l3 3 5-5" /> },
  { label: "Credit", icon: <path d="M2 5h20v14H2zM2 10h20M6 15h4" /> }
];

// Gatehouse's browser sandbox starts with a pending $125 credit against $480.
export function CreditGraphic() {
  const [step, setStep] = useState(0);
  return (
    <figure className={`${styles.panel} ${styles.credit}`}>
      <figcaption>$125 credit <span>Simulation</span></figcaption>
      <div className={styles.route} aria-hidden="true">
        {stages.map(({ label, icon }, i) => (
          <div key={label} data-active={i <= Math.min(step + 1, 2)} data-pending={i === 1 && !step}>
            <svg width="42" height="42" viewBox="0 0 24 24" stroke="currentColor" fill="none"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
            {label}
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <span role="status">
          <b>{step ? "$355" : "$480"}</b> {step === 2 ? "after retry" : "balance"}
          <span className="sr-only">{["Pending approval", "Approved", "No second credit"][step]}</span>
        </span>
        <button type="button" onClick={() => setStep((step + 1) % 3)}>
          {["Approve $125", "Retry credit", "Reset"][step]}
        </button>
      </div>
    </figure>
  );
}

// Bundled AWS snapshots demo-002 and demo-003 in cloudsentinel/web/public/demo/demo_scans.json.
const scans = [
  { name: "Jan 8", score: 72, values: [75, 65, 70, 80] },
  { name: "Jan 10", score: 78, values: [80, 70, 75, 85] }
];

export function PostureGraphic() {
  const [scan, setScan] = useState(1);
  const { score, values, name } = scans[scan];
  return (
    <figure className={`${styles.panel} ${styles.posture}`}>
      <figcaption>AWS posture <span>Demo scans</span></figcaption>
      <div className={styles.breakdown} aria-live="polite" aria-atomic="true">
        <div className={styles.gauge}>
          <svg aria-hidden="true" viewBox="0 0 88 88" fill="none" strokeWidth="6">
            <circle cx="44" cy="44" r="40" stroke="#ffffff29" />
            <circle cx="44" cy="44" r="40" pathLength="100" strokeDasharray={`${score} 100`}
              stroke="#8ce3d0" strokeLinecap="round" transform="rotate(-90 44 44)" />
          </svg>
          <b>{score}</b> <span>of 100</span>
        </div>
        <dl>
          {["Identity", "Logging", "Network", "Data"].map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><i style={{ "--score": values[i] / 100 } as CSSProperties} />{values[i]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.controls}>
        <span>{name}, 2026</span>
        <button type="button" onClick={() => setScan(1 - scan)}>View {scans[1 - scan].name}</button>
      </div>
    </figure>
  );
}

export function CaseGraphic() {
  return (
    <figure className={`${styles.panel} ${styles.alerts}`}>
      <figcaption>Alert correlation <span>Simulation</span></figcaption>
      <div className={styles.entities}>
        <ul>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" /><path d="M4 21v-2c0-8 16-8 16 0v2" /></svg>
            User
          </li>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 4h20v13H2zM12 17v4m-5 0h10" /></svg>
            Workstation
          </li>
          <li>
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" /></svg>
            IP address
          </li>
        </ul>
        <svg className={styles.connections} viewBox="0 0 90 104" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M0 2 C45 2 45 52 90 52 M0 52 H90 M0 102 C45 102 45 52 90 52" stroke="#8cdcca" strokeWidth="1.5" />
        </svg>
        <div className={styles.case}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h7l3 3h10v12H2zM2 10h20" /></svg>
          <b>1 case</b>
          <span>Escalated</span>
        </div>
      </div>
    </figure>
  );
}

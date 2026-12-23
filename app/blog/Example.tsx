import styles from "./writing.module.css";

const samples: Record<string, [string, string, string]> = {
  "aegis-cloud": [
    "Compare spend per order",
    "Divide each period’s spend by its paid orders. If a period has no orders, flag it for review instead of manufacturing a zero unit cost.",
`def unit_cost(spend, orders):
    if orders == 0:
        return None
    return spend / orders`
  ],
  "relay-telemetry": [
    "Compare the expected and observed routes",
    "Each pair contains an event ID and its destination. The two differences show the missing route and the unexpected one. This check assumes immutable events and ignores repeated copies of the same pair.",
`expected = {("A", "events"), ("B", "events"),
            ("C", "quarantine")}
actual = {(i, "events") for i in "ABC"}

missing = expected - actual
extra = actual - expected
# C is missing from quarantine.
# C is unexpected in events.`
  ],
  "gatehouse-mcp": [
    "Check the state a reviewer saw",
    "This simplified check runs with the case locked. A matching version lets the review proceed to policy evaluation. It never authorizes the credit on its own.",
`def review_state(saved, current, now, deadline):
    if now >= deadline:
        return "expired"
    if saved != current:
        return "stale"
    return "recheck policy"`
  ]
};

export function Example({ project }: { project: string }) {
  const sample = samples[project];
  if (!sample) return null;
  const [title, description, code] = sample;
  return (
    <figure className={styles.sample}>
      <figcaption>
        <span className="eyebrow">Illustrative Python</span>
        <strong>{title}</strong>
      </figcaption>
      <pre><code>{code.split(/(#[^\n]*|"[^"]*"|\b(?:def|if|return|None|for|in|0)\b)/g)
        .map((token, i) => i % 2 ? <span key={i} className={token.startsWith("#") ? styles.comment : token.startsWith('"') ? styles.literal : styles.keyword}>{token}</span> : token)}</code></pre>
      <p>{description}</p>
    </figure>
  );
}

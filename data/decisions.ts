export const decisions: Record<string, { question: string; choice: string; tradeoff: string; source: string }[]> = {
  "aegis-cloud": [
    {
      question: "How can a balanced invoice hide two errors?",
      choice: "I check each workload by day. In a fault test, I moved one cent between two days in the same month. Both daily checks failed even though the invoice still balanced.",
      tradeoff: "A monthly check needs fewer comparisons. The daily check narrows the search. I’d still need provider invoices to verify real charges.",
      source: "https://github.com/dhyeysanghvi15/aegis-cloud/blob/main/warehouse/README.md#how-the-tests-catch-false-agreement"
    },
    {
      question: "Why compare whole plans instead of ranking fixes?",
      choice: "A high-value fix can use up the time needed for two fixes worth more together. I use dynamic programming to keep the best combination for each budget and effort level.",
      tradeoff: "A ranked list is simpler to compute. My planner can track many more combinations as limits grow, so I discard plans that cost more for the same effort without improving the result.",
      source: "https://github.com/dhyeysanghvi15/aegis-cloud/blob/main/docs/decisions.md#choose-the-portfolio"
    }
  ],
  "relay-telemetry": [
    {
      question: "Should a storage outage trigger a worker restart?",
      choice: "I separate process health from readiness. When I suspended ClickHouse, the worker stayed alive while its readiness check returned HTTP 503. It recovered when storage resumed.",
      tradeoff: "A single health check is easier to monitor, but restarting a healthy worker won’t restore storage. I expose the last commit time so a stalled worker is easier to spot.",
      source: "https://github.com/dhyeysanghvi15/relay-telemetry/blob/main/docs/failure-drills.md"
    },
    {
      question: "When should the benchmark clock stop?",
      choice: "I time each run through verification in ClickHouse. Stopping when Kafka accepts the last message would have made the slowest run to reconcile look like the fastest.",
      tradeoff: "My timing includes the verifier’s queries and its half-second polling interval. I use it to compare whole batches. I’d need per-event timestamps to measure how long individual records wait.",
      source: "https://github.com/dhyeysanghvi15/relay-telemetry/blob/main/docs/benchmark.md#read-the-two-rates-correctly"
    }
  ],
  "gatehouse-mcp": [
    {
      question: "Should the agent know a case exists?",
      choice: "I return the same denial for an unknown case and a case owned by another tenant. A caller can’t use different error messages to discover another customer’s records.",
      tradeoff: "Separate errors would make a mistyped ID easier to diagnose. With a shared response, support staff need to check the case number through an authorized channel.",
      source: "https://github.com/dhyeysanghvi15/gatehouse-mcp/blob/main/docs/design.md#what-the-caller-controls"
    },
    {
      question: "What survives a failed credit?",
      choice: "I write the audit entry in the same transaction as the credit. When a test forced the ledger insert to fail, the balance rolled back and I could retry the original request after the repair.",
      tradeoff: "The rollback also removes uncommitted audit entries. I’d use a separate operational log to investigate failed attempts and keep the ledger focused on committed decisions.",
      source: "https://github.com/dhyeysanghvi15/gatehouse-mcp/blob/main/docs/design.md#failure-evidence"
    }
  ]
};

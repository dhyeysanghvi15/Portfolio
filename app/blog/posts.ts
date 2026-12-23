interface Note {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  project: string;
  name: string;
  minutes: number;
  intro: string;
  figure: {
    caption: string;
    columns: [string, string, string];
    rows: [string, string, string][];
  };
  sections: { heading: string; paragraphs: string[] }[];
  experiment: string;
  sources: { label: string; url: string }[];
}

export const posts: Note[] = [
  {
    slug: "cloud-spend-investigations",
    title: "Why I’d investigate a $48 cloud overrun first",
    summary: "An archive and a checkout service both ran over budget. Following the access history changed which one I would investigate first.",
    category: "Cloud security",
    name: "Aegis",
    project: "aegis-cloud",
    date: "2026-12-23",
    minutes: 2,
    intro: "Sort the Aegis demo by excess spending and the archive barely registers. Its bill came in $47.89 above forecast over two weeks. Another service spent more than $23,000 extra. With time for one access review, I’d open the archive first.",
    figure: {
      caption: "Two synthetic workloads over the same 14 days",
      columns: ["Workload", "Over forecast", "What changed"],
      rows: [
        ["Beacon Checkout", "$23,137.02", "An approved launch brought in more paid orders."],
        ["Harbor Archive", "$47.89", "An external reader gained access to restricted data."]
      ]
    },
    sections: [
      {
        heading: "What did the extra spend buy?",
        paragraphs: [
          "For checkout, I’d divide the bill by paid orders. That denominator matters. A surge in requests could come from a retry loop, while paid orders tie the increase to completed business.",
          "In this simulation, cost per paid order fell 6.03%. The launch was approved, service health held and more customers paid. I’d keep watching conversion while the launch runs. A spending cap applied at this point could interrupt healthy orders."
        ]
      },
      {
        heading: "A permission can change before the bill does",
        paragraphs: [
          "The archive has a different problem. A new reader can access restricted records before a single billable read appears. I’d check who authorized the grant, contain the unexpected access and look for object reads during the exposure window.",
          "I’d keep the incident record precise. The grant establishes that a reader had access. A claim that someone downloaded data needs its own evidence, and an empty log only helps if read logging covered that window."
        ]
      },
      {
        heading: "Keep the explanation next to the alert",
        paragraphs: [
          "In Aegis I joined each billing window to access, demand and service health signals. The decision rules give unexpected access priority even when demand also looks healthy. If evidence is missing, the case stays open for investigation. That makes it possible to challenge a recommendation by pointing to a specific missing fact."
        ]
      }
    ],
    experiment: "Compare the two cases below. Hide the dollar amounts and decide which action you would take. Then put the amounts back and decide whether they change your first call.",
    sources: [
      { label: "Inspect Harbor Archive", url: "https://dhyeysanghvi15.github.io/aegis-cloud/#case/AE-103" },
      { label: "Inspect Beacon Checkout", url: "https://dhyeysanghvi15.github.io/aegis-cloud/#case/AE-102" },
      { label: "Review the decision rules", url: "https://github.com/dhyeysanghvi15/aegis-cloud/blob/main/docs/decisions.md" }
    ]
  },
  {
    slug: "missing-audit-events",
    title: "When every ID arrives but the audit trail is wrong",
    summary: "In Relay, I interrupted a database write between two tables. The recovery test had to check where each event landed.",
    category: "Data reliability",
    name: "Relay",
    project: "relay-telemetry",
    date: "2026-12-23",
    minutes: 2,
    intro: "Suppose the producer sends IDs A, B and C. The database holds A, B and B. Both sides report three rows, but C is gone. Counting distinct IDs catches that example. What if all three IDs arrive and one lands in the wrong table?",
    figure: {
      caption: "A three-event example with matching counts and IDs",
      columns: ["Event ID", "Expected table", "Observed table"],
      rows: [
        ["A", "Events", "Events"],
        ["B", "Events", "Events"],
        ["C", "Quarantine", "Events"]
      ]
    },
    sections: [
      {
        heading: "Decide what counts as delivered",
        paragraphs: [
          "Relay accepts valid audit records and sends rejected records to quarantine for inspection. In the example, C went through as a valid event. The worker could report a clean queue while a downstream analyst is already using a record that failed validation.",
          "I keep a manifest of each source ID and its expected table. The verifier compares those pairs with the logical rows in both ClickHouse tables. It can flag a record that arrived at the wrong destination even if every ID appears exactly once."
        ]
      },
      {
        heading: "Break the second write",
        paragraphs: [
          "In a separate local drill I made the quarantine table unavailable. Kafka had 1,100 deliveries representing 1,000 distinct synthetic IDs. The first write left 990 valid IDs visible in ClickHouse. The remaining ten belonged in quarantine.",
          "The worker retried the second write, then exited without committing that batch’s Kafka offsets. I restored the table and restarted the same consumer group. All 1,100 deliveries replayed. The verifier found 990 accepted IDs, ten quarantined IDs and no missing or unexpected IDs."
        ]
      },
      {
        heading: "Be precise about recovery",
        paragraphs: [
          "The gap between writes was real. A reader could see the accepted rows before the quarantined rows existed. Relay uses ClickHouse FINAL to read logically deduplicated records while physical duplicates can still await a merge.",
          "For these immutable inputs I can check the recovered state. If two different payloads ever shared an ID, I’d need a separate conflict rule before I could trust that check."
        ]
      }
    ],
    experiment: "The browser replay shows a different failure. Pause after the worker restarts and compare the duplicate deliveries with the count of admin grants. Then read the storage drill for the two-table test.",
    sources: [
      { label: "Open the replay at 00:26", url: "https://dhyeysanghvi15.github.io/relay-telemetry/#scenario=redelivery&t=26&view=rate" },
      { label: "Read the failure drills", url: "https://github.com/dhyeysanghvi15/relay-telemetry/blob/main/docs/failure-drills.md" }
    ]
  },
  {
    slug: "safe-agent-retries",
    title: "How a $1 credit invalidates a $125 approval",
    summary: "A support agent can retry a dropped request. A reviewer still needs to know which version of the case they approved.",
    category: "AI agent security",
    name: "Gatehouse",
    project: "gatehouse-mcp",
    date: "2026-12-23",
    minutes: 2,
    intro: "A reviewer opens a request to issue a $125 credit against a $480 balance. While they read the case, a different request applies a $1 credit. The balance still covers the original amount. In Gatehouse, the original approval is now stale.",
    figure: {
      caption: "Two independent runs in the Gatehouse sandbox",
      columns: ["Starting balance", "Action", "Result"],
      rows: [
        ["$480", "Approve $125, then replay", "$355 remains. One credit."],
        ["$480", "Apply $1, then try to approve $125", "$479 remains. Review is stale."]
      ]
    },
    sections: [
      {
        heading: "A retry needs a stable identity",
        paragraphs: [
          "Imagine the gateway applies a credit and the connection drops before the agent receives the response. Issuing a fresh instruction could credit the same complaint twice.",
          "I use the agent identity and request ID as a unique pair in PostgreSQL. Repeating the same call retrieves the stored outcome. Reusing that ID with a different amount returns HTTP 409. A caller that invents a new ID on every retry loses this protection."
        ]
      },
      {
        heading: "Approval needs a version",
        paragraphs: [
          "The $1 example has two legitimate request IDs. Either credit could be an attempt to resolve the same complaint. I want a person to see that change before committing to the larger adjustment.",
          "When a request goes to review, Gatehouse stores the case version, arguments and deadline. It releases the database lock while the reviewer decides. On approval it locks the request and case again, checks the deadline and version, then rechecks the policy. The competing credit advanced the version, so the old review can’t authorize the change."
        ]
      },
      {
        heading: "Where the guarantee ends",
        paragraphs: [
          "In the local transaction test, six concurrent approvals for one request produced one simulated credit. The credit, balance update, result and audit records share a database transaction.",
          "An external payment service would sit outside that transaction. Before connecting one, I’d test how long it remembers a request ID and how to reconcile a timeout after the provider has already applied a credit."
        ]
      }
    ],
    experiment: "Approve the opening request and select Replay. Reset the sandbox, apply the competing $1 credit and try the original approval again. Compare the audit entries in the two runs.",
    sources: [
      { label: "Try the sandbox", url: "https://dhyeysanghvi15.github.io/gatehouse-mcp/" },
      { label: "Inspect the transaction boundaries", url: "https://github.com/dhyeysanghvi15/gatehouse-mcp/blob/main/docs/design.md" },
      { label: "Read the workflow tests", url: "https://github.com/dhyeysanghvi15/gatehouse-mcp/blob/main/tests/test_workflow.py" }
    ]
  }
];

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC"
  });
}

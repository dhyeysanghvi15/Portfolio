import type { ProjectName } from "@/lib/project-status";

type Study = {
  field: string;
  summary: string;
  problem: string;
  built: string;
  outcome: string;
  run: number;
  revision: string;
  metrics: { value: string; label: string; source: string }[];
  context: string;
};

// These measurements belong to the linked runs. Refreshing a build badge must
// never assign old coverage or benchmark results to a different commit.
export const featured: Record<ProjectName, Study> = {
  "aegis-cloud": {
    field: "Cloud security and cost analysis",
    summary: "I built Aegis to distinguish a product launch from unauthorized cloud use. It connects 34,560 simulated AWS and Azure charges to changes in access and demand.",
    problem: "A spike in cloud spend can signal new customers or an unauthorized deployment.",
    built: "I joined hourly charges with access logs and service activity, then modeled which fixes fit the team’s budget.",
    outcome: "A two-pass replay reconciled 34,560 distinct charges to the cent, even after retries.",
    run: 51073118871,
    revision: "8569a033dfa713205f4ddfd8aef26c1128e8fb9f",
    metrics: [
      { value: "119", label: "Python tests passed", source: "job/157698545336" },
      { value: "79.7%", label: "Go collector statement coverage", source: "job/157698544907" },
      { value: "5 of 5", label: "Terraform tests passed", source: "job/157698545212" }
    ],
    context: "Coverage measures the Go collector. Cloud charges, access events and savings estimates use synthetic data."
  },
  "relay-telemetry": {
    field: "Event streaming and reliability",
    summary: "I built Relay to find missing or duplicated audit events after an outage. It reconciled all 10,000 IDs when ClickHouse recovered in a storage test.",
    problem: "A duplicate can hide a missing audit event even when the row count looks right.",
    built: "I tracked the expected destination of each event and checked both ClickHouse tables after a Kafka replay.",
    outcome: "After a simulated database outage, the worker recovered and accounted for all 10,000 source IDs.",
    run: 51073130983,
    revision: "8f487c306c61ebd9c1388ab04c8c7d0ec4974c41",
    metrics: [
      { value: "25,959", label: "Verified IDs per second", source: "docs/benchmark.md" },
      { value: "96.9%", label: "Simulation package coverage", source: "job/157698585485" },
      { value: "61.9%", label: "Stream package coverage", source: "job/157698585485" }
    ],
    context: "Throughput is the median of three 100,000-ID runs on one host, from publishing through verification. Coverage counts Go statements in each named package."
  },
  "gatehouse-mcp": {
    field: "AI agent security and authorization",
    summary: "I built Gatehouse so an AI agent can safely retry a credit request after a lost response. Six concurrent approvals produced one credit in a database test.",
    problem: "An agent loses the response to a $125 credit. Retrying could pay the customer twice.",
    built: "I put an approval gateway in front of PostgreSQL and tied each policy decision to a unique request ID.",
    outcome: "Six simultaneous approvals produced one credit. A retry returned the stored result.",
    run: 51073120332,
    revision: "33e3bd09a3bda3df32680a89f1f5caa292ffcc21",
    metrics: [
      { value: "36", label: "Python tests passed", source: "job/157698550008" },
      { value: "42 of 42", label: "Policy tests passed", source: "job/157698550008" },
      { value: "100%", label: "Rego policy coverage", source: "job/157698550008" }
    ],
    context: "Coverage applies only to the authorization policy. The concurrency test uses PostgreSQL and a simulated ledger. No money changes hands."
  }
};

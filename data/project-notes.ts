// Short, source-backed decisions for projects that do not have a long-form study.
export const projectNotes: Record<string, { summary: string; decision: string; path: string }> = {
  cloudsentinel: {
    summary: "I built an AWS dashboard that compares snapshots and flags broad permissions. Reviewers can see which grant changed and how to narrow it.",
    decision: "I run the policy checks locally so reviewers can try the demo without AWS credentials. The checks cover fewer cases than IAM Access Analyzer.",
    path: "api/app/policy_doctor.py"
  },
  "autotriage-soar-dashboard": {
    summary: "I built a dashboard that groups related alerts into cases. In a local test it accepted 1,000 synthetic alerts at 312.9 per second with no ingestion failures.",
    decision: "A queue separates ingestion from scoring so an incoming burst can wait for a worker. The measured rate covers ingestion only. An accepted alert can still be waiting for a decision.",
    path: "TEST_REPORT.md"
  },
  "detection-pack-lab": {
    summary: "I wrote 20 Sigma rules and a Python test suite to catch detection regressions. A replay of 100 synthetic events produced all 28 expected alerts.",
    decision: "Labeled samples make each test repeatable. I’d also review live traffic with an analyst before estimating how often a rule will raise a false alarm.",
    path: "docs/TEST_REPORT.md"
  },
  ThreatOps: {
    summary: "I built ten incident investigations with simulated logs in Elastic and Kibana. Analysts can trace a suspicious sign-in to a policy change and justify their response.",
    decision: "Each case uses the same synthetic timeline for every investigator. That makes conclusions easy to compare, but leaves out evidence sources the scenario didn’t model.",
    path: "reports/completed-examples/CASE-001-tech-report.md"
  },
  HygieiaOS: {
    summary: "I built an offline wellness app with a local vault. Users can check a voice transcript before acting and keep routines running without a connection.",
    decision: "Storing check-ins on the device avoids background uploads. Keeping a second copy requires an explicit backup.",
    path: "PRIVACY.md"
  },
  "Student-DBMS": {
    summary: "I built a Python menu for finding and updating student records. It organizes grades, subject choices and family information across four CSV files.",
    decision: "CSV lets users inspect each file directly. A change that spans multiple files needs extra checks to keep the records consistent.",
    path: "comp%20project%2012.py"
  },
  Portfolio: {
    summary: "I built this site to connect project summaries with test runs and interactive examples. The project list refreshes from GitHub and uses a saved catalog during outages.",
    decision: "The saved catalog keeps projects browsable when GitHub is unavailable. It can be out of date, so the project list labels that fallback.",
    path: "lib/projects.ts"
  }
};

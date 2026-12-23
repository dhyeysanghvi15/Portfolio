export const aegis = {
  title: "Aegis",
  slug: "aegis-cloud",
  demo: "https://dhyeysanghvi15.github.io/aegis-cloud/",
  summary: "Distinguish launch traffic from unauthorized GPU use in a simulated AWS and Azure environment. Compare billing and access records, then choose fixes within budget.",
  problem: "A bigger cloud bill could mean a successful product launch or an unauthorized GPU deployment.",
  approach: "I trained a separate ridge regression for each of 12 workloads on 106 days of synthetic data. I held out the final 14 days to measure how much extra spend came from demand and how much came from cost per unit.",
  security: "The analyst proposes a change. Open Policy Agent checks who can review it, and PostgreSQL records the votes. A change to the evidence invalidates a pending proposal.",
  results: "ClickHouse reconciled 34,560 unique hourly charges to the dashboard across 1,440 workload-days. The two calculations agreed to the cent.",
  next: "I would pilot Aegis in read-only mode on one service, compare recommendations with the team’s incident records and measure false alarms before considering automation.",
  stack: ["Go", "Kafka", "Python", "ClickHouse", "PostgreSQL", "Open Policy Agent", "Next.js"],
  metrics: ["35,244 deliveries", "540 retries", "144 invalid charges", "34,560 unique charges"]
};

export const profile = {
  name: "Dhyey Sanghvi",
  role: "Cybersecurity Graduate",
  positioning: {
    headline:
      "AWS-first security, Cybersecurity & Cloud Security graduate building secure, scalable software—automating detections, hardening AWS environments, and using data engineering + AI to turn telemetry into real-world security outcomes.",
    subhead:
      "Cybersecurity & Cloud Security Graduate | Secure Software • AWS Hardening • Detection Automation • Data + AI"
  },
  contact: {
    phone: "+1 623-206-9860",
    email: "sanghvidhyey@gmail.com",
    linkedin: "https://www.linkedin.com/in/dhyeysanghvi/",
    github: "https://github.com/dhyeysanghvi15"
  },
  education: {
    school: "Arizona State University",
    degree: "B.S. Computer Science (Cybersecurity)",
    dates: "Aug 2022 - May 2026",
    graduation: "May 2026",
    minor: "Mathematics",
    certificate: "Applied Business Data Analytics",
    activities:
      "Activities and societies: CodeDevils, Software Developers Association, Scholars of Physical Mathematics at ASU",
    skills: [
      "Object Oriented Programming",
      "Information Assurance",
      "Cybersecurity Fundamentals",
      "Data Analytics"
    ],
    secondary: {
      school: "Delhi Public School Modern Indian School (DPS-MIS)",
      degree: "High School Diploma, Science",
      dates: "Apr 2009 - Mar 2022",
      gpa: "3.90"
    }
  },
  stats: [
    { label: "Telemetry processed", value: "1TB+" },
    { label: "Operating regions covered", value: "12" },
    { label: "Enterprise users supported", value: "100+" },
    { label: "Daily log volume", value: "50GB+" }
  ],
  experience: [
    {
      company: "CloudFountain Inc.",
      role: "Cybersecurity and AI Engineer",
      location: "Belmont, MA",
      dates: "Jul 2026 - Present",
      tools: [
        { name: "Salesforce CRM" },
        { name: "OAuth 2.0" },
        { name: "REST APIs" },
        { name: "IAM", icon: "iam" },
        { name: "AI / RAG" },
        { name: "NIST/CIS Controls", icon: "cisnist" }
      ],
      highlights: [
        "Configured and tested Salesforce CRM integrations using OAuth 2.0, REST APIs, and scoped permissions for Account and Opportunity objects; validated authenticated data retrieval and record-management workflows in a development environment.",
        "Evaluated Opportunity stage controls, validation requirements, and notification workflows; documented business rules and secure automation designs for controlled record updates and consistent data handling.",
        "Supported cloud security and IAM reviews covering authentication, least-privilege permissions, API exposure, and configuration risks; documented findings and remediation recommendations aligned with NIST/CIS principles.",
        "Researched AI security and RAG architectures, including prompt injection, data leakage controls, model evaluation, and guardrails; developed technical documentation and integration recommendations."
      ],
      metrics: ["OAuth 2.0 integrations", "Least-privilege access", "NIST/CIS reviews", "AI security research"]
    },
    {
      company: "Projacs International",
      role: "Cybersecurity Analyst Intern",
      location: "Doha, Qatar",
      dates: "May 2024 - Jul 2024",
      tools: [
        { name: "AWS", icon: "aws" },
        { name: "Apache Airflow", icon: "airflow" },
        { name: "PostgreSQL", icon: "postgres" },
        { name: "Elasticsearch", icon: "elasticsearch" },
        { name: "CloudTrail" }
      ],
      highlights: [
        "Airflow ETL in Python/PostgreSQL handled 1TB+ telemetry; latency cut from 2s to 300ms.",
        "Zero-trust data lake on AWS S3/IAM/KMS with encryption-at-rest, access logging, and compliance for 100+ enterprise users.",
        "CloudTrail to Elasticsearch anomaly detection across 12 operating regions. Detection time reduced by 40%.",
        "Python log normalization for SIEM ingestion improved alert accuracy; triage time reduced by 35%."
      ],
      metrics: ["1TB+ telemetry", "2s -> 300ms", "12 regions", "40% faster detection"]
    },
    {
      company: "Human Resources Office - ASU",
      role: "Office Data Aide",
      location: "Tempe, AZ",
      dates: "Aug 2023 - Jan 2024",
      tools: [
        { name: "Python", icon: "python" },
        { name: "SQL" },
        { name: "RBAC" }
      ],
      highlights: [
        "Python + Excel macros reduced manual entry by 75% across 350+ faculty profiles.",
        "SQL relational databases cut query response time 4x for 20+ daily HR requests.",
        "RBAC and access reviews ensured FERPA + ASU privacy compliance.",
        "Python audit scripts flagged anomalies/duplicates; quarterly audits with zero discrepancies."
      ],
      metrics: ["75% less manual entry", "4x faster queries", "350+ profiles"]
    },
    {
      company: "Keepet Containers",
      role: "Cybersecurity & IT Intern",
      location: "Gujarat, India",
      dates: "May 2023 - Aug 2023",
      tools: [
        { name: "Docker", icon: "docker" },
        { name: "Suricata IDS" },
        { name: "Metasploit", icon: "metasploit" },
        { name: "Burp Suite", icon: "burpsuite" },
        { name: "Elasticsearch", icon: "elasticsearch" }
      ],
      highlights: [
        "Suricata IDS in Docker processed 50GB+ logs/day; false positives reduced 26%.",
        "Metasploit + Burp Suite testing uncovered 12 critical exploits in internal VLANs.",
        "Elasticsearch correlation across firewall/DHCP/app logs improved incident traceability; 99.2% SLA adherence.",
        "CIS-aligned reports prevented $25K potential data loss."
      ],
      metrics: ["50GB+ logs/day", "26% fewer false positives", "$25K risk avoided"]
    },
    {
      company: "Toastmasters International",
      role: "Vice President Education",
      location: "Doha, Qatar",
      dates: "Mar 2020 - Aug 2021",
      tools: [
        { name: "Public Speaking" },
        { name: "Data-driven Decision Making" },
        { name: "Strategic Planning" },
        { name: "Data Governance" }
      ],
      highlights: [
        "Developed and executed strategic plans to enhance student performance, achieving a 10% improvement in academic metrics while aligning with institutional mission.",
        "Spearheaded membership growth for the Gavels Club, increasing retention by 25% through onboarding, orientation sessions, and follow-ups.",
        "Organized cultural events and workshops, boosting participation by 30% and fostering inclusivity and cultural awareness among 75+ students."
      ],
      metrics: [
        "10% academic uplift",
        "25% retention increase",
        "30% participation growth",
        "75+ students"
      ]
    }
  ],
  projects: [
    aegis,
    {
      "slug": "relay-telemetry",
      "title": "Relay",
      "summary": "Can 10,000 stored rows hide a missing audit event? Relay checks each event ID and destination after a pipeline failure.",
      "stack": [
        "Go",
        "Kafka",
        "ClickHouse",
        "Prometheus",
        "Grafana"
      ],
      "problem": "A duplicate can replace a missing record without changing the total count. For an audit trail, that missing event could be a permission change.",
      "approach": "I recorded the expected destination for each source ID, then compared the manifest with ClickHouse after pausing a consumer or interrupting a write.",
      "security": "A replay should leave evidence of duplicates and missing events. Comparing IDs also reveals records that landed in the wrong destination.",
      "results": "One worker verified a median of 25,959 IDs per second across three single-host runs of 100,000 synthetic IDs each. The measurement spans publication through reconciliation. The browser demo is a separate simulation.",
      "metrics": [
        "3 runs",
        "100,000 IDs per run",
        "Single host"
      ],
      "next": "Test multiple workers across separate hosts and measure how long the oldest pending event waits during recovery."
    },
    {
      "slug": "gatehouse-mcp",
      "title": "Gatehouse",
      "summary": "A customer credit is approved, but the connection drops. Gatehouse lets an AI agent retry without issuing a second credit.",
      "stack": [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Open Policy Agent",
        "MCP"
      ],
      "problem": "A support agent requests a $125 credit. Losing the response leaves it unable to tell whether the action succeeded.",
      "approach": "I put a FastAPI gateway between agent tools and the database. It checks identity and policy, then uses the request ID to look up the original decision when a caller retries.",
      "security": "A separate reviewer approves sensitive changes. The agent has no tool for approving its own requests.",
      "results": "In the repository’s transaction test, six concurrent approvals for the same request produced one credit. The sandbox lets you explore that workflow without moving money.",
      "metrics": [
        "6 concurrent approvals",
        "1 credit in the test"
      ],
      "next": "Test the same retry behavior against an external payment provider with its own idempotency window."
    },
    {
      "slug": "eazy-route",
      "title": "Eazy Route",
      "summary": "I led backend work on routing, mileage and agency dashboards for a mobile clinician scheduling app in a four-person ASU capstone.",
      "stack": [
        "Node.js",
        "PostgreSQL",
        "AWS EC2",
        "Docker",
        "Express",
        "Prisma"
      ],
      "problem": "Mobile clinicians need a daily route between patient visits. Agency staff need to reconcile those visits with mileage and reimbursement reports.",
      "approach": "I built APIs for agency dashboards, trip totals and mileage reporting. I also worked on appointment records and messaging, tested endpoints in Postman and deployed services with Docker on EC2.",
      "security": "I used authenticated service requests for messaging. This case study omits patient details and sponsor data.",
      "results": "I corrected visit counts and remaining-visit calculations, then checked trip totals and distance against test appointments. Our team demonstrated changes to Evolve HealthTech Solutions and used feedback to refine the next sprint.",
      "metrics": [
        "ASU capstone",
        "4-person team",
        "May 2026"
      ],
      "next": "Add regression tests for rescheduled visits and changes to mileage totals across reporting periods."
    },
    {
      title: "Healthcare Automation System",
      slug: "healthcare-automation-system",
      summary: "I documented setup and role-based workflows for a team’s JavaFX healthcare app. Patients, nurses and physicians each get a different view of shared records.",
      problem: "The same visit record needs to support three different tasks, from checking an appointment to reviewing clinical information.",
      approach: "Our team used JavaFX and SQLite for a desktop prototype. I documented how to configure it and try each role’s workflow.",
      security: "SQLite keeps setup simple for a local demonstration. A deployment with real patient data would need a separate privacy review and tests of authorization on every operation.",
      results: "The prototype provides separate patient, nurse and physician workflows backed by a shared local database.",
      next: "Test access boundaries with synthetic records, including attempts to access records belonging to another user.",
      stack: ["Java", "JavaFX", "SQLite"],
      metrics: ["3 role views", "Team project"]
    },
    {
      title: "Face Recognition Attendance System",
      slug: "face-recognition-attendance-system",
      summary: "I built an OpenCV attendance prototype that compares camera frames with enrolled records. It checks for a same-day entry before recording a match.",
      problem: "A camera can see the same person across many frames, creating repeated attendance entries.",
      approach: "I compared camera frames with enrolled records in Python and checked PostgreSQL for an existing entry before writing a check-in.",
      security: "The matching loop processes one check-in per frame, so groups need separate captures. A real deployment would also need consent, retention limits and a manual alternative.",
      results: "The prototype checks for a previous entry for the same person and day before recording attendance. The check alone cannot prevent a race between two cameras.",
      next: "Enforce uniqueness in the database and test simultaneous requests from two stations.",
      stack: ["Python", "OpenCV", "PostgreSQL"],
      metrics: ["Same-day duplicate check"]
    },
    {
      title: "Customer Churn Prediction System",
      slug: "customer-churn-prediction-system",
      summary: "I paired a churn prediction model with a Tableau dashboard so reviewers could compare retention risk across customer groups.",
      problem: "A team reviewing customer attrition needs to see which groups are at risk and where to focus outreach.",
      approach: "I built features and predictive models in Python, then used Tableau to compare customer groups. Group summaries are easy to scan, but can hide individual cases.",
      security: "I used access controls for analytics and checked the data before modeling.",
      results: "The dashboard brings churn indicators together for review. Measuring the effect of outreach would require comparing retention against a control group.",
      next: "Add drift monitoring and evaluate outreach outcomes over time.",
      stack: ["scikit-learn", "Tableau", "Python"],
      metrics: ["Retention dashboard"]
    }
  ],
  skills: {
    "Security & Monitoring": [
      { name: "Suricata IDS", icon: "suricata" },
      { name: "Metasploit", icon: "metasploit" },
      { name: "Burp Suite", icon: "burpsuite" },
      { name: "Elasticsearch", icon: "elasticsearch" },
      { name: "IBM QRadar", icon: "qradar" },
      { name: "Wireshark", icon: "wireshark" },
      { name: "IAM", icon: "iam" },
      { name: "CIS/NIST Controls", icon: "cisnist" },
      { name: "Zero-Trust", icon: "zerotrust" },
      { name: "SIEM pipelines", icon: "siem" },
      { name: "CloudTrail", icon: "cloud" },
      { name: "access control mgmt", icon: "accesscontrol" }
    ],
    "Programming & Databases": [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C/C++", icon: "cplusplus" },
      { name: "SQL", icon: "sql" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "R", icon: "r" },
      { name: "VBA", icon: "vba" },
      { name: "JavaFX", icon: "javafx" },
      { name: "JDBC", icon: "jdbc" },
      { name: "Excel macros", icon: "excel" }
    ],
    "Cloud & Infra": [
      { name: "AWS S3", icon: "aws" },
      { name: "IAM", icon: "iam" },
      { name: "KMS", icon: "kms" },
      { name: "CloudTrail", icon: "cloud" },
      { name: "GCP", icon: "gcp" },
      { name: "Docker", icon: "docker" },
      { name: "Apache Airflow", icon: "airflow" },
      { name: "CI/CD", icon: "cicd" },
      { name: "cloud data lakes", icon: "cloud" },
      { name: "RBAC", icon: "rbac" }
    ],
    "AI/ML & Data": [
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "scikit-learn", icon: "sklearn" },
      { name: "OpenCV", icon: "opencv" },
      { name: "CNNs", icon: "cnn" },
      { name: "Apache Spark", icon: "spark" },
      { name: "feature engineering", icon: "feature" },
      { name: "predictive modeling", icon: "predict" }
    ],
    Visualization: [
      { name: "Tableau", icon: "tableau" },
      { name: "Power BI", icon: "powerbi" },
      { name: "Matplotlib", icon: "matplotlib" },
      { name: "seaborn", icon: "seaborn" },
      { name: "KPI reporting", icon: "kpi" },
      { name: "SQL analytics", icon: "sql" }
    ]
  },
  featuredRepos: [
    {
      name: "Growingacompetency",
      description: "Git/GitHub competency showcase",
      url: "https://github.com/dhyeysanghvi15/Growingacompetency"
    },
    {
      name: "FaceRecognitionAttendanceSystem",
      description: "CNN-powered attendance system",
      url: "https://github.com/dhyeysanghvi15/FaceRecognitionAttendanceSystem"
    },
    {
      name: "Student-DBMS",
      description: "Student database management",
      url: "https://github.com/dhyeysanghvi15/Student-DBMS"
    },
    {
      name: "Healthcare-Automation-System",
      description: "Healthcare workflow automation",
      url: "https://github.com/dhyeysanghvi15/Healthcare-Automation-System"
    },
    {
      name: "dhyeysanghvi15",
      description: "GitHub profile README",
      url: "https://github.com/dhyeysanghvi15"
    }
  ]
};

export type Profile = typeof profile;

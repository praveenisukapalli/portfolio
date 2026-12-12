// Data for the JavaScript features (diagrams, typing effect, contact form, years of experience).
// Static page copy lives in index.html so it renders without JavaScript and stays crawlable.

const CAREER_START = new Date(2022, 5, 1); // Joined Infosys in June 2022
const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;

/** Years since CAREER_START, rounded to one decimal (e.g. "4.5"). Whole numbers drop the ".0" (e.g. "5"). */
export function yearsOfExperience(now = new Date()) {
  const years = Math.round(((now - CAREER_START) / YEAR_MS) * 10) / 10;
  return Number.isInteger(years) ? String(years) : years.toFixed(1);
}

export const profile = {
  email: "praveen22801@gmail.com",
  // Formspree form endpoint (form ID from formspree.io)
  contactEndpoint: "https://formspree.io/f/xeagdpzq",
};

export const typingPhrases = [
  "scalable APIs",
  "GraphQL services",
  "serverless workflows on AWS",
  "automated batch processes",
  "well-tested backends",
];

// Systems section diagrams (drawn by flows.js): each flow is a tab, each node is one stage.
export const flows = [
  {
    id: "web",
    label: "Web backend services",
    icon: "i-server",
    caption:
      "How a request from the web application travels through the serverless backend I build, from the edge down to the database.",
    nodes: [
      {
        icon: "i-user",
        title: "Web client",
        tech: ["REST", "GraphQL"],
        detail:
          "Business users work in the web application, which calls the backend over REST and GraphQL for ordering, packaging and supply chain operations.",
      },
      {
        icon: "i-shield",
        title: "API Gateway",
        tech: ["API Gateway", "Lambda authorizer"],
        detail:
          "API Gateway is the single entry point. A Lambda authorizer checks every request before it reaches the backend, so unauthorized calls are rejected at the edge.",
      },
      {
        icon: "i-zap",
        title: "Serverless API",
        tech: ["AWS Lambda", "Express", "Apollo GraphQL"],
        detail:
          "The backend runs on AWS Lambda as an Express app, with Apollo GraphQL serving queries and mutations alongside the REST routes.",
      },
      {
        icon: "i-code",
        title: "Service layer",
        tech: ["Node.js", "TypeScript", "S3", "Other teams' APIs"],
        detail:
          "Typed services hold the business rules: validation, orchestration and consistent error handling. They also read and write files in S3 and call other teams' APIs for shared data.",
      },
      {
        icon: "i-database",
        title: "Data",
        tech: ["TypeORM", "pg", "RDS PostgreSQL"],
        detail:
          "Services access Amazon RDS for PostgreSQL through TypeORM and the pg driver, with well-structured schemas and optimized queries for high-volume transactions.",
      },
    ],
  },
  {
    id: "batches",
    label: "Automated batch processing",
    icon: "i-zap",
    caption:
      "Scheduled batches that automate almost all daily business flows, cutting manual intervention by 75%. Users now only make manual adjustments for their daily needs.",
    nodes: [
      {
        icon: "i-clock",
        title: "Schedule & orchestrate",
        tech: ["EventBridge", "Step Functions"],
        detail:
          "EventBridge schedules start each batch automatically. Batches that depend on each other are chained with Step Functions, so they run in the right order.",
      },
      {
        icon: "i-cpu",
        title: "Process",
        tech: ["Lambda", "ECS", "Node.js"],
        detail:
          "Each batch runs where it fits best: lighter batches on AWS Lambda, heavier and longer-running ones on ECS. They cover vehicle and part line planning, daily order release, order summaries and business calculations.",
      },
      {
        icon: "i-database",
        title: "Bulk load",
        tech: ["S3", "PostgreSQL"],
        detail:
          "Instead of inserting rows one query at a time, results are written to CSV files in S3 and bulk-imported into PostgreSQL, which made large loads much faster.",
      },
      {
        icon: "i-send",
        title: "Deliver & notify",
        tech: ["Files", "SNS", "SES"],
        detail:
          "Results are stored in our database and delivered as generated files for downstream systems. Users are notified by email through SNS and SES.",
      },
      {
        icon: "i-activity",
        title: "Monitor",
        tech: ["CloudWatch Logs"],
        detail: "CloudWatch Logs give visibility into every run, so issues can be traced and fixed quickly during production support.",
      },
    ],
  },
  {
    id: "delivery",
    label: "Quality & delivery",
    icon: "i-check-circle",
    caption: "How every change, for web services and batches alike, gets from a commit to production.",
    nodes: [
      {
        icon: "i-git",
        title: "Code & test",
        tech: ["Git", "Mocha", "Chai"],
        detail:
          "Changes go through code review, backed by automated functional and regression tests that raised coverage to 85% and reduced production defects.",
      },
      {
        icon: "i-box",
        title: "CI/CD to QA",
        tech: ["CI/CD pipelines"],
        detail: "Every commit triggers CI/CD pipelines that build the code and deploy it to the QA environment for validation.",
      },
      {
        icon: "i-file",
        title: "Release",
        tech: ["GitHub Releases", "JFrog"],
        detail: "A versioned GitHub release is created, and the release artifacts are stored in JFrog.",
      },
      {
        icon: "i-rocket",
        title: "Deploy to production",
        tech: ["Deployment templates", "DR region"],
        detail:
          "Production deployments are requested from standard templates for serverless web services and ECS batches, pulling the latest version from JFrog. A disaster recovery (DR) region adds resilience.",
      },
    ],
  },
];

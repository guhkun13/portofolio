import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Teguh Atma Wijaya",
  initials: "TA",
  location: "Lombok, Indonesia (UTC+8), remote — overlaps APAC & Australia hours",
  about: "Backend Engineer (Go)",
  summary:
    "Backend engineer with 7+ years of experience, the last 4 years in Go. I have worked remotely for 4+ years. I build microservices with gRPC, Kafka, PostgreSQL and Redis, and I care about correct, safe and well-monitored systems. Now at a payment gateway, where I build bank integrations, fix bugs that affect money, and handle releases. I like work that protects money and customers: correct payments, safe data, and alerts before customers notice. I enjoy hands-on coding, code reviews, and helping teammates.",
  siteUrl: "https://guhkun.netlify.app",
  personalWebsiteUrl: "https://guhkun.netlify.app",
  resumePdfUrl: "/resume.pdf",
  contact: {
    email: "guhkun13@gmail.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/guhkun13",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/guhkun13",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "University of Indonesia",
      degree: "Bachelor of Computer Science",
    },
  ],
  languages: ["English (fluent)", "Bahasa Indonesia (native)"],
  work: [
    {
      company: "Durianpay",
      badges: [],
      title: "Software Engineer",
      start: "Sep 2025",
      end: null,
      description: "Payment gateway · Remote",
      highlights: [
        "Built virtual account payments for a new bank end to end in Go, so merchants can accept payments through that bank. Improved and fixed the connection to a bank clearing system. My work spans 15+ gRPC microservices.",
        "Stopped a bug where two refund requests sent in the same second could both succeed, so the total refunded could go over the amount paid. Fixed the code, added a PostgreSQL unique index so the database itself blocks a second active refund, and cleaned up the bad data. Built a scanner that finds stuck refunds so they can be retried, with a switch to turn it off quickly.",
        "Protected merchant data: found and fixed bugs where one merchant could reach another merchant's data (BOLA/IDOR), plus an SQL injection and an open redirect. Closed 79 dependency security alerts in 11 PRs, bringing open alerts to zero.",
        "Moved merchants' virtual account payments to a new provider, switching one merchant at a time with a feature flag, and built a Kafka consumer for the new provider's payment callbacks. Added daily limits per payment method (by amount or number of transactions), so a merchant over the limit is blocked only for that payment method.",
        "Added Prometheus metrics, Grafana alerts and Jaeger tracing to payment flows, so the team sees failures before merchants report them.",
        "Wrote Go unit tests for my changes, wrote design docs for new bank products, reviewed teammates' pull requests, and handled monthly and hotfix releases across 6+ services on Kubernetes.",
      ],
    },
    {
      company: "AssistX Enterprise",
      badges: [],
      title: "Backend Co-Engineering Manager",
      start: "Dec 2024",
      end: "Aug 2025",
      description: "Jakarta, Indonesia",
      highlights: [
        "Led the backend side of a document processing system, working with a remote AI team in France, India and Pakistan that built the models. Replaced slow synchronous HTTP calls to their services with a queue to stop timeout errors. In end-to-end tests the OCR approach took about 3 minutes per document, too slow for the project timeline, so I pushed for a faster option. The AI team moved to a Vision-Language Model and I integrated it, bringing processing down to about 3 seconds.",
        "Designed 8+ services for an on-premises document processing system with strict client security rules (API gateway, batch processors, compression engine, legacy integration). Architecture walkthroughs and demos for the client helped win a multi-year contract.",
        "Wrote the company's Go coding standards and used them in code reviews, so everyone wrote and reviewed code the same way.",
        "Trained 5+ engineers in Docker, GitLab CI/CD, DDD and SOLID, and helped teams deploy on their own.",
      ],
    },
    {
      company: "AssistX Enterprise",
      badges: [],
      title: "Backend Engineer",
      start: "Dec 2023",
      end: "Dec 2024",
      description: "Jakarta, Indonesia",
      highlights: [
        "Split a large file-compression app (Laravel/Python) into small stateless workers on NSQ, which removed deadlocks.",
        "Replaced manual deployments with Docker images, cutting setup time from 4 hours to 20 minutes. Built a Samba integration so Windows users could process files on Linux servers.",
      ],
    },
    {
      company: "Evermos",
      badges: [],
      title: "Backend Engineer",
      start: "Aug 2022",
      end: "Aug 2023",
      description: "Social-commerce platform · Remote",
      highlights: [
        "Built and maintained features in Go services using clean architecture and DDD, from planning with product managers to release.",
        "Built internal admin tools with Appsmith (low-code), so they could be made without writing a full app from scratch.",
      ],
    },
    {
      company: "Makara Mas",
      badges: [],
      title: "Software Engineer",
      start: "Aug 2019",
      end: "Aug 2022",
      description: "Remote (2020 – 2022) · Depok (2019 – 2020)",
      highlights: [
        "Built and maintained the MAJA billing and payment system in PHP. Added BNI QRIS and BCA virtual account payments.",
        "Built an app to manage billers and transaction logs, which replaced manual work.",
        "In my first year (Aug 2019 – May 2020) I was also IT team lead for the development team, and helped the team start using Scrum.",
      ],
    },
    {
      company: "Pusilkom UI",
      badges: [],
      title: "Software Engineer",
      start: "Jun 2018",
      end: "Jul 2019",
      description: "Depok, Indonesia",
      highlights: [
        "Rebuilt smart parking and door access systems to be event-driven, using ZeroMQ.",
        "Built Presentronik, a smart-card class attendance system linked to the university's academic system, and rolled it out across faculties.",
      ],
    },
  ],
  skills: [
    {
      label: "Languages",
      items: ["Go", "Python", "PHP", "JavaScript/TypeScript", "SQL"],
    },
    {
      label: "Backend",
      items: [
        "Microservices",
        "gRPC",
        "REST",
        "event-driven design",
        "Clean Architecture",
        "DDD",
        "unit testing (go test)",
      ],
    },
    {
      label: "Data & messaging",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Kafka",
        "NSQ",
        "RabbitMQ",
        "AWS SQS/SNS",
      ],
    },
    {
      label: "Infra & monitoring",
      items: [
        "Docker",
        "Kubernetes",
        "CI/CD (GitHub Actions, GitLab CI)",
        "AWS",
        "GCP",
        "Prometheus",
        "Grafana",
        "Jaeger",
        "OpenTelemetry",
        "Sentry",
        "feature flags (Unleash)",
      ],
    },
    {
      label: "Domain",
      items: [
        "payments (virtual accounts, QRIS, refunds, bank transfers)",
        "API security (BOLA/IDOR, SQL injection)",
      ],
    },
  ],
  projects: [
    {
      title: "Andieni",
      period: "2021 – 2024",
      techStack: [],
      description:
        "e-signature and mail system for the University of Indonesia Archives Office, connected to the national e-signature agency (BSrE).",
    },
    {
      title: "Government e-office systems",
      period: "2019 – 2021",
      techStack: [],
      description:
        "digital mail systems for the Indonesia Defense University and the National Agency of Drug and Food Control (BPOM).",
    },
  ],
};

export const SECTION_TITLES = {
  summary: "Summary",
  skills: "Technical Skills",
  work: "Experience",
  projects: "Selected Projects (freelance)",
  education: "Education & Languages",
} satisfies Partial<Record<keyof ResumeData, string>>;

import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Teguh Atma Wijaya",
  initials: "TA",
  location: "Lombok, Indonesia (UTC+8), remote — overlaps APAC & Australia hours",
  about: "Backend Engineer (Go)",
  summary:
    "Backend engineer with 7+ years of experience, mainly in Go since 2022, including 4+ years of remote work. Currently at a payment gateway, working on Go microservices with gRPC, Kafka, PostgreSQL and Redis: bank integrations, refund and security fixes, monitoring, and releases. I care about correct payments, safe data, and catching problems before customers do. I enjoy hands-on coding, code reviews, and helping teammates.",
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
        "Built virtual account payments for a new bank end to end in Go, so merchants can accept payments through that bank. Improved and fixed the connection to a bank clearing system. My changes touched 15+ services.",
        "Fixed a race condition in refund processing with a code fix, a PostgreSQL unique index, and a data cleanup.",
        "Fixed access-control and input-validation security bugs found through code reviews and security scans. Upgraded vulnerable versions of gRPC, OpenTelemetry and a compression library across 11 services.",
        "Moved merchants' virtual account payments to a new provider, switching one merchant at a time with a feature flag, and built a Kafka consumer for the new provider's payment callbacks. Added daily limits per payment method (by amount or number of transactions), so a merchant over the limit is blocked only for that payment method.",
        "Added Prometheus metrics, an error-rate alert and Jaeger tracing to several payment flows, to help the team spot failures earlier.",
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
        "Designed and supervised 8+ services for an on-premises document processing system with strict client security rules (API gateway, batch processors, compression engine, legacy integration). Presented architecture walkthroughs and demos to the client.",
        "Wrote Go coding standards for the backend team and used them in code reviews.",
        "Ran training sessions for 5+ engineers on Docker, GitLab CI/CD, DDD and SOLID, and showed teams how to deploy their own apps.",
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
        "Worked on the company's core product, an automatic file compression engine (PDF and other formats), which became the entry point to a railway operator client. Rewrote the service layer around the Python compression core in Go, and moved processing from synchronous calls to asynchronous workers on NSQ.",
        "Packaged the services as Docker images, replacing manual deployments and cutting setup time from 4 hours to 20 minutes. Built a Samba integration so Windows users could process files on Linux servers.",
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
        "Built features in Go services, including product ratings, reviews with photos, and blocking of inappropriate review photos, using clean architecture and DDD. Fixed bugs and worked with product managers from planning to release.",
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
        "Maintained and added features to MAJA, the company's existing billing and payment system (PHP). Integrated BNI QRIS and BCA virtual account payments.",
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
        "Built a smart-card parking system from scratch on Raspberry Pi, and worked on a smart-card door access system, both using an event-driven design with ZeroMQ.",
        "Helped build Presentronik with lecturers and other teams: a smart-card class attendance system on Raspberry Pi, linked to the university's academic system. Supported training and rollout across faculties.",
        "Worked on a digital signage system: Raspberry Pi devices connected to monitors, where staff choose remotely which videos or web pages each screen shows.",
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
        "Redis",
        "Kafka",
        "NSQ",
      ],
    },
    {
      label: "Infra & monitoring",
      items: [
        "Docker",
        "Kubernetes (deploying services)",
        "CI/CD (GitHub Actions, GitLab CI)",
        "Prometheus",
        "Grafana",
        "Jaeger",
        "feature flags (Unleash)",
      ],
    },
    {
      label: "Also used (lighter)",
      items: ["MongoDB", "RabbitMQ", "AWS (incl. SQS/SNS)", "GCP", "OpenTelemetry"],
    },
    {
      label: "Domain",
      items: [
        "payments and billing (virtual accounts, QRIS, refunds, bank transfers)",
        "document processing with AI models",
        "social commerce",
        "e-office and e-signature (BSrE)",
        "smart-card and IoT systems (Raspberry Pi)",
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

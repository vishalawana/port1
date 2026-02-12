import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Selected projects showcasing backend architecture, distributed systems, and full stack development.",
};

interface Project {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    github?: string;
}

const projects: Project[] = [
    {
        title: "Distributed Task Queue",
        description:
            "A fault-tolerant distributed task queue built with Node.js and Redis. Supports delayed jobs, retries with exponential backoff, dead letter queues, and real-time monitoring. Handles 50k+ jobs/minute in production.",
        tech: ["Node.js", "Redis", "TypeScript", "Bull", "Docker"],
        github: "https://github.com",
    },
    {
        title: "Real-time Analytics Engine",
        description:
            "High-throughput event ingestion and analytics pipeline. Processes millions of events daily with sub-second query latency using ClickHouse and materialized views.",
        tech: ["Go", "ClickHouse", "Kafka", "gRPC", "Kubernetes"],
        github: "https://github.com",
    },
    {
        title: "API Gateway & Auth Service",
        description:
            "Custom API gateway with JWT authentication, rate limiting, request validation, and circuit breaker patterns. Centralized auth service with OAuth2, RBAC, and audit logging.",
        tech: ["Node.js", "PostgreSQL", "Redis", "JWT", "Docker"],
        github: "https://github.com",
        link: "https://example.com",
    },
    {
        title: "Infrastructure as Code Platform",
        description:
            "Internal developer platform for provisioning and managing cloud infrastructure. Terraform modules wrapped in a friendly API with approval workflows and drift detection.",
        tech: ["Python", "Terraform", "AWS", "FastAPI", "React"],
        github: "https://github.com",
    },
    {
        title: "Event-Driven Order System",
        description:
            "Microservices-based order management system using event sourcing and CQRS. Guarantees exactly-once processing with idempotency keys and saga orchestration.",
        tech: ["TypeScript", "Kafka", "PostgreSQL", "Docker", "gRPC"],
        github: "https://github.com",
    },
    {
        title: "CLI Database Migration Tool",
        description:
            "Zero-dependency database migration CLI supporting PostgreSQL, MySQL, and SQLite. Features transactional migrations, dry-run mode, and automatic rollback on failure.",
        tech: ["Go", "PostgreSQL", "MySQL", "SQLite"],
        github: "https://github.com",
    },
];

export default function ProjectsPage() {
    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                <p className="text-muted">
                    Selected work in backend systems, infrastructure, and distributed
                    architecture.
                </p>
            </div>

            {/* Project Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                    <article
                        key={project.title}
                        className="group flex flex-col rounded-lg border border-border bg-surface p-6 transition-all hover:border-border-light glow"
                    >
                        <div className="mb-4 flex items-start justify-between">
                            <h2 className="font-medium text-foreground transition-colors group-hover:text-accent">
                                {project.title}
                            </h2>
                            <div className="flex shrink-0 gap-2">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted transition-colors hover:text-foreground"
                                        aria-label={`${project.title} source code`}
                                    >
                                        <svg
                                            className="h-4 w-4"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                        </svg>
                                    </a>
                                )}
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-muted transition-colors hover:text-foreground"
                                        aria-label={`${project.title} live demo`}
                                    >
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            strokeWidth={2}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                                            />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>
                        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
                            {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                                <span
                                    key={t}
                                    className="rounded border border-border bg-surface-light px-2 py-0.5 font-mono text-[10px] text-muted"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}

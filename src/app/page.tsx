import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";

/* ─── Data ─── */
const skills = [
  { name: "Node.js", icon: "⬡" },
  { name: "TypeScript", icon: "TS" },
  { name: "Go", icon: "Go" },
  { name: "Python", icon: "Py" },
  { name: "PostgreSQL", icon: "PG" },
  { name: "MongoDB", icon: "DB" },
  { name: "Redis", icon: "R" },
  { name: "Docker", icon: "🐳" },
  { name: "Kubernetes", icon: "K8s" },
  { name: "AWS", icon: "☁" },
  { name: "GraphQL", icon: "◈" },
  { name: "Kafka", icon: "K" },
  { name: "gRPC", icon: "gR" },
  { name: "Git", icon: "G" },
  { name: "Linux", icon: "🐧" },
  { name: "React", icon: "⚛" },
];

const experience = [
  {
    role: "Senior Backend Developer",
    company: "Tech Company",
    period: "2023 — Present",
    description:
      "Architecting and building scalable microservices handling 50M+ daily requests. Leading backend team of 5 engineers. Designed event-driven systems with Kafka and implemented CI/CD pipelines reducing deploy time by 70%.",
    tech: ["Node.js", "Go", "Kubernetes", "Kafka", "PostgreSQL"],
  },
  {
    role: "Full Stack Developer",
    company: "Startup Inc.",
    period: "2021 — 2023",
    description:
      "Built core platform from ground up — REST APIs, real-time WebSocket features, and React dashboards. Optimized database queries reducing p95 latency from 800ms to 120ms.",
    tech: ["TypeScript", "React", "PostgreSQL", "Redis", "Docker"],
  },
  {
    role: "Backend Developer",
    company: "Digital Agency",
    period: "2019 — 2021",
    description:
      "Developed high-throughput APIs for e-commerce clients. Built payment integration systems and automated reporting pipelines processing 100K+ transactions daily.",
    tech: ["Node.js", "Python", "MongoDB", "AWS", "Docker"],
  },
];

const projects = [
  {
    title: "Distributed Task Queue",
    description:
      "Fault-tolerant distributed task queue with delayed jobs, retries, dead letter queues, and real-time monitoring. Handles 50k+ jobs/minute.",
    tech: ["Node.js", "Redis", "TypeScript", "Docker"],
    github: "#",
  },
  {
    title: "Real-time Analytics Engine",
    description:
      "High-throughput event ingestion pipeline processing millions of events daily with sub-second query latency using ClickHouse.",
    tech: ["Go", "ClickHouse", "Kafka", "gRPC"],
    github: "#",
  },
  {
    title: "API Gateway & Auth Service",
    description:
      "Custom API gateway with JWT auth, rate limiting, circuit breakers, and centralized OAuth2 with RBAC and audit logging.",
    tech: ["Node.js", "PostgreSQL", "Redis", "JWT"],
    github: "#",
    live: "#",
  },
  {
    title: "Event-Driven Order System",
    description:
      "Microservices-based order management with event sourcing, CQRS, and saga orchestration for exactly-once processing.",
    tech: ["TypeScript", "Kafka", "PostgreSQL", "gRPC"],
    github: "#",
  },
];

const education = [
  { title: "B.Tech, Computer Science", institution: "University" },
  { title: "AWS Certified Solutions Architect", institution: "Amazon Web Services" },
  { title: "Certified Kubernetes Administrator", institution: "CNCF" },
];

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div>
      {/* ═══════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════ */}
      <section
        id="home"
        className="hero-section relative flex min-h-screen items-end justify-center overflow-hidden"
      >
        {/* Large Display Text — MERN STACK */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none z-[1]">
          <h1 className="hero-title-main">
            MERN STACK
          </h1>
          <span className="hero-title-sub">
            Developer
          </span>
        </div>

        {/* Center Portrait */}
        <div className="relative flex items-end justify-center w-full">
          <div className="hero-portrait-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-photo.png"
              alt="Vishal — MERN Stack Developer"
              className="hero-portrait"
              loading="eager"
            />
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-[3] flex items-end justify-between px-8 lg:px-16 pb-8 lg:pb-12">
          {/* Left — Education */}
          <div className="hero-info-left">
            <p className="hero-info-label">BTech.</p>
            <p className="hero-info-value">Computer Science</p>
          </div>

          {/* Right — Name */}
          <div className="hero-info-right text-right">
            <p className="hero-info-label">Vishal</p>
            <p className="hero-info-value">Developer</p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ */}
      {/* REST OF PAGE — constrained */}
      {/* ═══════════════════════════════ */}
      <div className="mx-auto max-w-5xl px-6 pb-20">

      {/* ═══════════════════════════════════════════ */}
      {/* ABOUT + EDUCATION */}
      {/* ═══════════════════════════════════════════ */}
      <section id="about" className="scroll-mt-20 py-24">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* About Me */}
          <div className="space-y-6">
            <h2 className="section-heading font-mono text-xs uppercase tracking-widest text-accent">
              About Me
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              I&apos;m a backend-heavy full stack developer with a deep passion
              for building systems that are reliable, performant, and scalable.
              With years of experience across startups and enterprises, I&apos;ve
              designed architectures serving millions of users.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              My expertise lies in designing distributed systems, optimizing
              database performance, and building APIs that developers love.
              I believe in clean code, comprehensive testing, and
              infrastructure as code.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              When I&apos;m not writing code, I share my learnings through my{" "}
              <Link href="/blog" className="text-accent hover:underline">
                blog
              </Link>{" "}
              on backend engineering and system design.
            </p>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-6">
            <h2 className="section-heading font-mono text-xs uppercase tracking-widest text-accent">
              Education & Certifications
            </h2>
            <div className="space-y-4">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted">{item.institution}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* PROFESSIONAL EXPERIENCE */}
      {/* ═══════════════════════════════════════════ */}
      <section id="experience" className="scroll-mt-20 py-24">
        <h2 className="mb-12 text-center font-mono text-xs uppercase tracking-widest text-accent">
          Professional Experience
        </h2>
        <div className="mx-auto max-w-3xl space-y-6">
          {experience.map((exp) => (
            <div
              key={exp.role}
              className="rounded-xl border border-border bg-surface p-6 transition-all hover:border-border-light glow"
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-medium text-foreground">{exp.role}</h3>
                  <p className="text-sm text-accent">{exp.company}</p>
                </div>
                <span className="rounded-full border border-border bg-surface-light px-3 py-1 font-mono text-[11px] text-muted">
                  {exp.period}
                </span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border bg-surface-light px-2 py-0.5 font-mono text-[10px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* SKILLS & TECHNOLOGIES */}
      {/* ═══════════════════════════════════════════ */}
      <section id="skills" className="scroll-mt-20 py-24">
        <h2 className="mb-12 text-center font-mono text-xs uppercase tracking-widest text-accent">
          Skills & Technologies
        </h2>
        <div className="mx-auto grid max-w-3xl grid-cols-4 gap-4 sm:grid-cols-6 md:grid-cols-8">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border bg-surface p-4 transition-all hover:border-accent/40 glow"
            >
              <span className="text-2xl">{skill.icon}</span>
              <span className="text-[10px] text-muted transition-colors group-hover:text-accent">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* PROJECTS */}
      {/* ═══════════════════════════════════════════ */}
      <section id="projects" className="scroll-mt-20 py-24">
        <h2 className="mb-12 text-center font-mono text-xs uppercase tracking-widest text-accent">
          Projects
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-all hover:border-border-light glow"
            >
              <div className="mb-3 flex items-start justify-between">
                <h3 className="font-medium text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <div className="flex shrink-0 gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-foreground" aria-label="Source code">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-foreground" aria-label="Live demo">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                    </a>
                  )}
                </div>
              </div>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="rounded border border-border bg-surface-light px-2 py-0.5 font-mono text-[10px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* BLOG PREVIEW */}
      {/* ═══════════════════════════════════════════ */}
      <section className="py-24">
        <div className="mb-12 flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            Latest Posts
          </h2>
          <Link
            href="/blog"
            className="link-underline text-xs text-muted transition-colors hover:text-foreground"
          >
            View all →
          </Link>
        </div>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-lg border border-border bg-surface p-5 transition-all hover:border-border-light glow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-medium text-foreground transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted line-clamp-1">
                    {post.description}
                  </p>
                </div>
                <time className="shrink-0 font-mono text-xs text-muted">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ */}
      {/* CONTACT */}
      {/* ═══════════════════════════════════════════ */}
      <section id="contact" className="scroll-mt-20 py-24">
        <div className="rounded-xl border border-border bg-surface p-10 text-center">
          <h2 className="mb-3 text-2xl font-bold">Let&apos;s build something together</h2>
          <p className="mx-auto mb-8 max-w-md text-sm text-muted">
            Interested in working together? Whether you have a complex backend
            challenge or need a full stack solution, I&apos;d love to hear from you.
          </p>
          <a
            href="mailto:hello@vishal.dev"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            Get in touch
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
      </div>{/* end constrained wrapper */}
    </div>
  );
}

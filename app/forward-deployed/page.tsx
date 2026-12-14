import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { profile, research } from "@/lib/profile";
import { SITE } from "@/lib/site";

const TITLE = "Forward Deployed Engineering";
const DESCRIPTION =
  "Stakeholder delivery, Python and TypeScript services, applied AI evaluation, and ML systems projects by Baavansh Reddy Gundlapalli.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/forward-deployed` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/forward-deployed`,
    type: "website",
  },
};

const projectEvidence = [
  {
    title: "Document Review Lab",
    category: "Agent workflows and hybrid retrieval",
    description:
      "A synthetic-invoice demo with FastAPI, LangGraph checkpoints, and human approval. In a small local evaluation, combining BM25 and Chroma moved top-result accuracy from 6 of 8 to 8 of 8 queries.",
    links: [
      {
        label: "Source and benchmark",
        href: `${profile.github}/document-review-lab`,
      },
    ],
    featured: true,
  },
  {
    title: "AgentMemry",
    category: "Retrieval and agent memory",
    description:
      "A published Python library for persistent agent memory. It uses local embeddings and SQLite, with cosine similarity, diversity reranking, and per-agent isolation.",
    links: [
      { label: "Source", href: `${profile.github}/agentmemry` },
      { label: "PyPI", href: profile.pypi },
    ],
  },
  {
    title: "LLM FactCheck",
    category: "RAG and evaluation",
    description:
      "Co-authored a 100-question TriviaQA study and shared manual error review. The comparison covered direct prompting, BM25 retrieval, and RAG. RAG moved normalized exact match from 66% to 69% on the pilot.",
    links: [{ label: "Research and results", href: research.repo }],
  },
  {
    title: "HealthResearch OMOP Lab",
    category: "Python and API integration",
    description:
      "A Dockerized FastAPI service that loads synthetic health records into PostgreSQL, exposes five FHIR-style resource types, and searches notes with BM25 and TF-IDF.",
    links: [
      {
        label: "Source and setup",
        href: `${profile.github}/healthresearch-omop-lab`,
      },
    ],
  },
  {
    title: "MLOps Deployment Lab",
    category: "Serving and monitoring",
    description:
      "A personal lab with FastAPI serving, MLflow rollbacks, and Prometheus and Evidently monitoring. The lab validated Kubernetes manifests against an API server. Application testing ran locally.",
    caseStudy: "/projects/mlops-deployment-lab",
    links: [
      {
        label: "Source and results",
        href: `${profile.github}/mlops-deployment-lab`,
      },
    ],
  },
];

const experienceEvidence = [
  {
    title: "LIVELY",
    role: "Full-Stack Engineering Extern",
    description:
      "Presented project work and spoke directly with nontechnical stakeholders on a five-person team. Connected Next.js event search to the team's FastAPI and Supabase backend so users could search live event data.",
  },
  {
    title: "TAIRC",
    role: "Backend and AI Systems Engineer · Jun–Nov 2026",
    description:
      "Built versioned TypeScript APIs for organizations and projects. Generated a client from OpenAPI, made retries safe with idempotent PostgreSQL writes, and verified tenant access controls.",
  },
  {
    title: "KAVACH",
    role: "Software Engineering and Backend/IoT Internships",
    description:
      "Connected IoT telemetry and AI detections to incident alerts. Validated device-to-dashboard data flows, documented integration issues, and supported Docker deployments.",
  },
];

export default function ForwardDeployedPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" className="relative">
        <div className="aurora pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
        <div className="relative mx-auto max-w-site px-6 pb-24 pt-28 md:pt-32">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-xs uppercase tracking-wider text-muted"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-lime">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-paper">
                Applied AI and Delivery
              </li>
            </ol>
          </nav>

          <header className="max-w-3xl">
            <h1 className="mt-8 font-display text-[clamp(2.2rem,6vw,4.25rem)] font-bold uppercase leading-[0.95] tracking-tight text-paper">
              {TITLE}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              I build backend integrations and applied AI projects, and have
              presented project work directly to stakeholders. This page brings
              together the work most relevant to a forward deployed role.
            </p>
            <p className="mt-4 font-mono text-sm text-paper">
              Available onsite in Chicago, IL or Houston, TX
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#project-evidence"
                className="inline-flex rounded-sm bg-lime px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wide text-ink hover:bg-paper"
              >
                View project evidence
              </a>
              <Link
                href="/#chat"
                className="glass inline-flex rounded-sm px-5 py-3 font-mono text-xs uppercase tracking-wide text-paper hover:text-lime"
              >
                Ask my portfolio assistant
              </Link>
            </div>
          </header>

          <section
            aria-labelledby="delivery-heading"
            className="mt-16 border-t border-line pt-8"
          >
            <h2
              id="delivery-heading"
              className="font-display text-2xl font-bold tracking-tight text-paper md:text-3xl"
            >
              Stakeholder and engineering delivery
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {experienceEvidence.map(({ title, role, description }) => (
                <li key={title} className="glass h-full rounded-lg p-5">
                  <h3 className="text-lg font-bold text-paper">{title}</h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-lime">
                    {role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="project-evidence"
            aria-labelledby="evidence-heading"
            className="mt-14 scroll-mt-24 border-t border-line pt-8"
          >
            <h2
              id="evidence-heading"
              className="font-display text-2xl font-bold tracking-tight text-paper md:text-3xl"
            >
              Project evidence
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {projectEvidence.map(
                ({
                  title,
                  category,
                  description,
                  links,
                  caseStudy,
                  featured,
                }) => (
                  <li
                    key={title}
                    className={`glass flex h-full flex-col rounded-lg p-5${featured ? " sm:col-span-2" : ""}`}
                  >
                    <p className="font-mono text-xs leading-relaxed text-lime">
                      {category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-paper">
                      {title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {caseStudy && (
                        <Link
                          href={caseStudy}
                          className="text-paper underline underline-offset-4 hover:text-lime"
                        >
                          Read case study
                        </Link>
                      )}
                      {links.map(({ label, href }) => (
                        <a
                          key={href}
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${label}: ${title}`}
                          className="text-paper underline underline-offset-4 hover:text-lime"
                        >
                          {label} <span aria-hidden>↗</span>
                        </a>
                      ))}
                    </div>
                  </li>
                ),
              )}
            </ul>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <Link
              href="/#work"
              className="text-paper underline underline-offset-4 hover:text-lime"
            >
              See all projects
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="text-paper underline underline-offset-4 hover:text-lime"
            >
              Email Baavansh
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

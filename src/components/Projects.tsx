
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Layers3,
  Monitor,
  Play,
  Video,
} from "lucide-react";

type ProjectCategory = "All" | "Full Stack" | "Frontend";

interface Project {
  title: string;
  category: string;
  description: string;
  highlight: string;
  features: string[];
  technologies: string[];
  icon: typeof Layers3;
  type: Exclude<ProjectCategory, "All">;
  github: string;
  demo: string;
  previewType: "workspace" | "analytics" | "api";
}

const categories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Frontend",
];

const projects: Project[] = [
  {
    title: "WorkSphere",
    category: "Full Stack Application",
    description:
      "A collaborative employee and project management system featuring role-based access control (RBAC), real-time dashboards, task workflows, and activity tracking.",
    highlight:
      "Implemented RBAC for managers & employees with custom task filters and automated REST API error handling.",
    features: [
      "Role-Based Access Control",
      "Workspace & Team Management",
      "Project & Task Tracking",
      "Real-Time Activity Dashboards",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    icon: Layers3,
    type: "Full Stack",
    github: "https://github.com/imRavi12/worksphere",
    demo: "https://worksphere-rosy.vercel.app",
    previewType: "workspace",
  },
  {
    title: "InsightFlow",
    category: "Frontend Application",
    description:
      "A modern business analytics dashboard featuring interactive data visualization, customer and transaction CRUD, pagination, search filtering, and date-range reports.",
    highlight:
      "Engineered dynamic Recharts visualizations powered by Zustand state management with instant CSV export.",
    features: [
      "Interactive Recharts Dashboard",
      "Customer & Transaction CRUD",
      "Search, Filters & Pagination",
      "Date-Range Reports & CSV Export",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Zustand",
    ],
    icon: Monitor,
    type: "Frontend",
    github: "https://github.com/imravi12/insightflows",
    demo: "https://insightflows.vercel.app/dashboard",
    previewType: "analytics",
  },
  {
    title: "VideoPlay",
    category: "Full Stack Application",
    description:
      "A full-stack video-sharing platform deployed on Vercel and Render with video streaming, uploads, creator channels, playlists, comments, watch history, and analytics.",
    highlight:
      "Built a React + Redux Toolkit frontend paired with Node/Express REST APIs, JWT auth, and Multer + Cloudinary media pipelines.",
    features: [
      "Video Streaming & Cloud Uploads",
      "Channels, Playlists & Comments",
      "Creator Dashboard & Watch History",
      "JWT Auth & Aggregate Pagination",
    ],
    technologies: [
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    icon: Video,
    type: "Full Stack",
    github: "https://github.com/imRavi12/VideoPlay",
    demo: "https://videoplay-frontend.vercel.app/",
    previewType: "api",
  },
];

function ProjectPreview({ type }: { type: Project["previewType"] }) {
  if (type === "workspace") {
    return (
      <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#080d1a] p-4">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono text-cyan-300">WorkSphere · RBAC</span>
          <span className="rounded bg-green-400/10 px-2 py-0.5 text-[11px] text-green-300">
            Manager View
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
            <p className="mb-1 font-medium text-slate-300">Backlog</p>
            <div className="h-1.5 w-10 rounded bg-slate-600" />
            <div className="mt-1.5 h-1.5 w-7 rounded bg-slate-700" />
          </div>
          <div className="rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-2">
            <p className="mb-1 font-medium text-cyan-300">Active</p>
            <div className="h-1.5 w-11 rounded bg-cyan-400/70" />
            <div className="mt-1.5 h-1.5 w-8 rounded bg-cyan-400/40" />
          </div>
          <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
            <p className="mb-1 font-medium text-green-300">Done</p>
            <div className="h-1.5 w-10 rounded bg-green-400/60" />
            <div className="mt-1.5 h-1.5 w-9 rounded bg-green-400/30" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "analytics") {
    const bars = [42, 68, 54, 86, 72, 95, 78];
    return (
      <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#080d1a] p-4">
        <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono text-cyan-300">InsightFlow · Metrics</span>
          <span className="rounded bg-cyan-400/10 px-2 py-0.5 text-[11px] text-cyan-300">
            CSV Export
          </span>
        </div>
        <div className="flex h-14 items-end gap-1.5 px-1">
          {bars.map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/40 to-cyan-300/80"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#080d1a] p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono text-cyan-300">VideoPlay · Streaming</span>
        <span className="rounded bg-green-400/10 px-2 py-0.5 text-[11px] text-green-300">
          Vercel + Render
        </span>
      </div>
      <div className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
        <div className="flex h-9 w-12 shrink-0 items-center justify-center rounded-md bg-cyan-400/15 text-cyan-300">
          <Play size={15} className="fill-cyan-300" />
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="h-2 w-3/4 rounded bg-slate-300/70" />
          <div className="h-1.5 w-1/2 rounded bg-slate-500/70" />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.type === selectedCategory);

  return (
    <section id="projects" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            What I've built
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            A selection of applications and backend systems demonstrating my
            frontend, backend, and full-stack engineering skills.
          </p>
        </motion.div>

        <div
          className="mb-10 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-10 rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-cyan-400 text-slate-950"
                    : "border border-white/10 bg-[#0d1526] text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-7 ${
            filteredProjects.length === 1
              ? "mx-auto max-w-xl grid-cols-1"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={22} />
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-medium text-cyan-300">
                    {project.type}
                  </span>
                </div>

                <ProjectPreview type={project.previewType} />

                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-white transition group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 rounded-xl border border-cyan-400/15 bg-cyan-400/5 p-3">
                  <p className="text-xs leading-5 text-cyan-200">
                    <span className="font-semibold text-cyan-400">
                      Highlight:{" "}
                    </span>
                    {project.highlight}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white">
                    Key Features
                  </h4>

                  <ul className="space-y-1.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-white">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      Source Code ↗
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                  {!project.demo && (
                    <span className="text-xs text-slate-500">
                      Backend service · Clone via GitHub
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

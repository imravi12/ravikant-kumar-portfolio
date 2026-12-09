
import { motion } from "framer-motion";
import {
  ExternalLink,
  Layers3,
  Monitor,
  Server,
} from "lucide-react";

const projects = [
  {
    title: "WorkSphere",
    category: "Full Stack Application",
    description:
      "A collaborative workspace management application with authentication, workspace management, projects, tasks, team collaboration, and activity tracking.",
    features: [
      "User Authentication",
      "Workspace Management",
      "Project & Task Management",
      "Activity Tracking",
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
  },
  {
    title: "InsightFlow",
    category: "Frontend Application",
    description:
      "A modern business analytics dashboard featuring data visualization, customer and transaction management, product tracking, reports, and responsive layouts.",
    features: [
      "Interactive Analytics Dashboard",
      "Charts & Data Visualization",
      "Customer and Transaction CRUD",
      "Search, Filters & CSV Export",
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
    github: "",
    demo: "https://insightflows.vercel.app/dashboard",
  },
  {
    title: "VideoPlay",
    category: "Backend API Project",
    description:
      "A backend project for a video platform, focused on video upload and management, user authentication, and backend API development.",
    features: [
      "Video Upload APIs",
      "User Authentication",
      "Backend API Development",
      "MongoDB Integration",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
    ],
    icon: Server,
    type: "Backend",
    github: "https://github.com/imRavi12/VideoPlay",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            What I've built
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            A selection of applications and development projects
            demonstrating my frontend, backend, and full-stack skills.
          </p>
        </motion.div>

        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 sm:p-8"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={25} />
                  </div>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-medium text-cyan-300">
                    {project.type}
                  </span>
                </div>

                <p className="mb-2 text-sm font-medium text-cyan-400">
                  {project.category}
                </p>

                <h3 className="text-2xl font-bold text-white transition group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    Key Features
                  </h4>

                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <h4 className="mb-3 text-sm font-semibold text-white">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      Source Code ↗
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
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

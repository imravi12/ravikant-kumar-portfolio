
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Cpu,
  Database,
  LayoutGrid,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Languages & Core",
    icon: Code2,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SQL",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "Frontend Development",
    icon: LayoutGrid,
    skills: [
      "React.js",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "React Router",
      "Recharts",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "API Integration",
      "CRUD Operations",
      "Microservices Concept",
    ],
  },
  {
    title: "Databases & ORM",
    icon: Database,
    skills: ["MongoDB", "Mongoose ODM", "MySQL", "SQL"],
  },
  {
    title: "Security & Auth",
    icon: ShieldCheck,
    skills: [
      "JSON Web Tokens (JWT)",
      "OAuth",
      "Bcrypt",
      "Cookie-based Authentication",
      "RBAC",
    ],
  },
  {
    title: "Tools & Cloud",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Render",
      "Cloudinary",
      "CI/CD Pipelines",
      "VS Code",
      "npm/yarn",
    ],
  },
];

const aiCapabilities = [
  {
    title: "AI-Assisted Coding & Debugging",
    icon: Bot,
    description:
      "Accelerating feature delivery, refactoring, debugging, and code optimization using modern AI coding assistants.",
    tags: [
      "ChatGPT",
      "GitHub Copilot",
      "Cursor",
      "AI-Assisted Coding",
      "Debugging & Optimization",
    ],
  },
  {
    title: "LLM API Integration",
    icon: Cpu,
    description:
      "Integrating frontier language model APIs into full-stack applications for intelligent features and automation.",
    tags: ["OpenAI", "Claude", "Gemini", "LLM API Integration"],
  },
  {
    title: "Prompt Engineering & Workflows",
    icon: Workflow,
    description:
      "Designing structured prompts and AI-powered development workflows for reliable, production-ready output.",
    tags: ["Prompt Engineering", "AI-Powered Workflows"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My technical toolkit
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            Technologies and tools I use to design, develop, and maintain
            modern web applications.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:border-cyan-400/40"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={22} />
                  </div>

                  <h3 className="font-semibold text-white">{group.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated AI & AI-Assisted Development Section */}
        <motion.div
          id="ai-development"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0d1526] via-[#0d1526] to-cyan-950/20 p-6 sm:p-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
                <Sparkles size={15} />
                Modern Engineering Workflow
              </p>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                AI &amp;{" "}
                <span className="text-cyan-400">AI-Assisted Development</span>
              </h3>
            </div>

            <p className="max-w-md text-sm leading-6 text-slate-400">
              Leveraging AI coding tools, prompt engineering, and LLM APIs to
              build, debug, and optimize full-stack software faster.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiCapabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#080d1a]/80 p-6 transition hover:border-cyan-400/40"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={22} />
                  </div>

                  <h4 className="mb-2 font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mb-5 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

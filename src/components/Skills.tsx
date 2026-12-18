
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  ShieldCheck,
  LayoutGrid,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
      "React Router",
    ],
  },
  {
    title: "State & Visualization",
    icon: LayoutGrid,
    skills: [
      "Redux",
      "Zustand",
      "Recharts",
      "Responsive Design",
      "Component Architecture",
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
    ],
  },
  {
    title: "Security & Auth",
    icon: ShieldCheck,
    skills: [
      "JWT Authentication",
      "OAuth",
      "Bcrypt",
      "Cookie-based Auth",
      "RBAC",
    ],
  },
  {
    title: "Databases & ORM",
    icon: Database,
    skills: ["MongoDB", "Mongoose", "MySQL", "SQL"],
  },
  {
    title: "Tools & Deployment",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Render",
      "CI/CD Pipelines",
      "VS Code",
    ],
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

                  <h3 className="font-semibold text-white">
                    {group.title}
                  </h3>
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
      </div>
    </section>
  );
}


import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Layers,
  Code2,
  Rocket,
  Lightbulb,
  Target,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, reusable, and structured code.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Breaking complex problems into practical solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description: "Exploring modern technologies and development practices.",
  },
  {
    icon: Target,
    title: "User Focused",
    description: "Building responsive and intuitive user experiences.",
  },
];

const quickFacts = [
  {
    icon: MapPin,
    label: "Location",
    value: "New Delhi, India",
  },
  {
    icon: Briefcase,
    label: "Availability",
    value: "Remote & On-site Roles",
  },
  {
    icon: Layers,
    label: "Primary Stack",
    value: "React, TypeScript, Node.js, MongoDB",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            A quick look at my engineering background, approach to full-stack
            development, and what I bring to a team.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-5 text-2xl font-semibold text-white">
              Building ideas into digital experiences
            </h3>

            <div className="space-y-4 leading-8 text-slate-400">
              <p>
                I'm a Full Stack MERN Developer with hands-on experience building
                responsive web applications and RESTful APIs using React,
                TypeScript, Node.js, Express.js, and MongoDB.
              </p>

              <p>
                I focus on JWT authentication, role-based access control (RBAC),
                predictable state management, and clean frontend-to-backend API
                integration so applications feel fast, secure, and reliable.
              </p>

              <p>
                I believe in continuous learning, writing maintainable code, and
                turning real-world product requirements into intuitive software.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {quickFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-white/10 bg-[#0d1526] p-4"
                  >
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-cyan-400">
                      <Icon size={15} />
                      {fact.label}
                    </div>
                    <p className="text-sm font-medium text-white">
                      {fact.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* What I Bring */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-5 text-2xl font-semibold text-white">
              What I Bring
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="rounded-xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-cyan-400/40"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                      <Icon size={22} />
                    </div>

                    <h4 className="mb-2 font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Rocket,
} from "lucide-react";

const experiences = [
  {
    role: "Freelance Web Developer",
    company: "Independent / Freelance",
    period: "Ongoing",
    description:
      "Working independently on web development projects, creating responsive interfaces and practical web solutions tailored to client and project requirements.",
    points: [
      "Developing responsive, mobile-first web interfaces with React and Tailwind CSS.",
      "Integrating RESTful APIs and structured client-side state management.",
      "Translating project requirements into deployed, maintainable web applications.",
    ],
    icon: Rocket,
  },
  {
    role: "Full Stack Developer Intern",
    company: "HM Webtech · Delhi NCR",
    period: "Dec 2024 – Jun 2025",
    description:
      "Developed and maintained full-stack web application features using JavaScript and modern frontend and backend technologies.",
    points: [
      "Built reusable frontend UI components and integrated backend REST APIs.",
      "Debugged, tested, and improved application performance in collaboration with the team.",
      "Contributed to end-to-end feature implementation with clean, maintainable code.",
    ],
    icon: Code2,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My journey
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Experience & <span className="text-cyan-400">Education</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            My professional experience, independent work, and academic
            background.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-cyan-400/30 sm:left-7" />

          <div className="space-y-10">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <motion.div
                  key={experience.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative pl-16 sm:pl-20"
                >
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0d1526] text-cyan-400 sm:left-2 sm:h-12 sm:w-12">
                    <Icon size={21} />
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:border-cyan-400/40 sm:p-8">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {experience.role}
                        </h3>

                        <p className="mt-1 font-medium text-cyan-400">
                          {experience.company}
                        </p>
                      </div>

                      <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                        {experience.period}
                      </span>
                    </div>

                    <p className="mt-5 leading-7 text-slate-400">
                      {experience.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {experience.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-6 text-slate-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-white/10 bg-[#0d1526] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <GraduationCap className="text-cyan-400" size={25} />
            <h3 className="text-xl font-bold text-white">
              Academic Background
            </h3>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-white">
                    Master of Computer Applications (MCA)
                  </h4>
                  <p className="mt-1 text-sm text-cyan-400">IGNOU</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
                  2024
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-white">
                    Bachelor of Computer Applications (BCA)
                  </h4>
                  <p className="mt-1 text-sm text-cyan-400">
                    Magadh University
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
                  2019
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

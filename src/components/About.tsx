
import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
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
            A little introduction to my professional journey, education, and
            approach to software development.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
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
                I'm a Full Stack Developer with experience in building web
                applications using JavaScript and modern web technologies.
              </p>

              <p>
                My development experience includes working with React,
                Node.js, Express.js, MongoDB, and REST APIs. I enjoy developing
                responsive interfaces and building backend functionality that
                makes applications practical and reliable.
              </p>

              <p>
                I believe in continuous learning, writing clean code, and
                improving my problem-solving skills while creating useful
                software solutions.
              </p>
            </div>

            {/* Education */}
            <div className="mt-9">
              <h4 className="mb-5 flex items-center gap-2 text-lg font-semibold text-white">
                <GraduationCap className="text-cyan-400" size={22} />
                Education
              </h4>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#0d1526] p-5">
                  <h5 className="font-semibold text-white">
                    Master of Computer Applications (MCA)
                  </h5>
                  <p className="mt-1 text-sm text-cyan-400">IGNOU</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0d1526] p-5">
                  <h5 className="font-semibold text-white">
                    Bachelor of Computer Applications (BCA)
                  </h5>
                  <p className="mt-1 text-sm text-cyan-400">
                    Magadh University
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience and Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            
            <div className="rounded-2xl border border-white/10 bg-[#0d1526] p-6 sm:p-8">
              <h4 className="mb-6 flex items-center gap-2 text-lg font-semibold text-white">
               <BriefcaseBusiness className="text-cyan-400" size={22} />
                Professional Experience
             </h4>

              <div className="space-y-8 border-l-2 border-cyan-400/40 pl-5">
             <div className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />
            
                  <h5 className="font-semibold text-white">Freelance Web Developer</h5>
                  <p className="mt-1 text-sm text-cyan-400">Freelance</p>

                 <p className="mt-3 text-sm leading-7 text-slate-400">
                    Working independently on web development projects, building
                   responsive user interfaces and practical web solutions based on
                    project requirements.
                </p>
               </div>

                <div className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />
        
                  <h5 className="font-semibold text-white">Full Stack Developer</h5>
                 <p className="mt-1 text-sm text-cyan-400">HM Webtech</p>

                 <p className="mt-3 text-sm leading-7 text-slate-400">
                   Worked on web development using JavaScript and modern frontend
                    and backend technologies, contributing to application
                    development and implementation.
                  </p>
                </div>
              </div>
            </div>
    

            <div className="mt-8">
              <h4 className="mb-5 text-lg font-semibold text-white">
                What I Bring
              </h4>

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
                      className="rounded-xl border border-white/10 bg-[#0d1526] p-5 transition hover:-translate-y-1 hover:border-cyan-400/40"
                    >
                      <Icon size={23} className="mb-4 text-cyan-400" />

                      <h5 className="mb-2 font-semibold text-white">
                        {item.title}
                      </h5>

                      <p className="text-sm leading-6 text-slate-400">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

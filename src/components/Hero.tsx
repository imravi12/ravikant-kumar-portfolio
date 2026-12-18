
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  Terminal,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 lg:px-8"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-xs font-medium tracking-wide text-cyan-300">
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          <p className="mb-3 text-lg font-medium text-slate-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Ravikant Kumar
          </h1>

          <h2 className="mt-4 text-2xl font-semibold leading-snug text-slate-300 sm:text-3xl">
            MERN Stack
            <span className="text-cyan-400"> Developer</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build modern, responsive, and scalable web applications using
            React, Node.js, Express.js, and MongoDB. I enjoy turning ideas into
            practical digital experiences through clean and maintainable code.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              View My Projects
              <ArrowDown
                size={19}
                className="transition group-hover:translate-y-0.5"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
              <ArrowRight size={18} />
            </a>

            <a
              href="/Ravikant_Kumar_CV.pdf"
              download="Ravikant_Kumar_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
            >
            <Download size={18} />
             Download Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <span className="text-sm text-slate-500">Connect with me</span>

            <a
              href="https://github.com/imRavi12"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-400 transition hover:text-cyan-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/Ravi1201"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-slate-400 transition hover:text-cyan-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -inset-5 rounded-3xl bg-gradient-to-r from-cyan-500/10 to-blue-600/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Terminal size={14} />
                developer.ts
              </div>

              <Code2 size={17} className="text-cyan-400" />
            </div>

            <div className="space-y-5 p-6 font-mono text-sm leading-7 sm:p-8">
              <div>
                <p className="text-slate-500">// A little about me</p>
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-amber-300">DeveloperProfile</span>{" "}
                  <span className="text-slate-400">=</span> {"{"}
                </p>

                <div className="pl-5">
                  <p>
                    <span className="text-sky-300">name</span>:{" "}
                    <span className="text-green-300">"Ravi"</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">role</span>:{" "}
                    <span className="text-green-300">
                      "MERN Stack Developer"
                    </span>
                    ,
                  </p>
                  <p>
                    <span className="text-sky-300">frontend</span>: [
                  </p>
                  <p className="pl-5 text-green-300">
                    "React", "TypeScript", "JavaScript"
                  </p>
                  <p>],</p>
                  <p>
                    <span className="text-sky-300">backend</span>: [
                  </p>
                  <p className="pl-5 text-green-300">
                    "Node.js", "Express.js"
                  </p>
                  <p>],</p>
                  <p>
                    <span className="text-sky-300">database</span>:{" "}
                    <span className="text-green-300">"MongoDB"</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">passion</span>:{" "}
                    <span className="text-green-300">
                      "Building great products"
                    </span>
                  </p>
                </div>

                <p>{"};"}</p>
              </div>

              <div className="rounded-lg border border-cyan-400/15 bg-cyan-400/5 p-4">
                <div className="mb-2 flex items-center gap-2 text-cyan-300">
                  <Code2 size={16} />
                  <span className="font-semibold">Currently building</span>
                </div>
                <p className="text-slate-400">
                  Full-stack applications with a focus on performance,
                  usability, and clean architecture.
                </p>
              </div>

              <p className="flex items-center gap-2 text-green-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Ready to build something great.
              </p>
            </div>
          </div>

          <div className="absolute -top-4 right-6 z-10 hidden rounded-xl border border-cyan-400/20 bg-[#111c30] px-4 py-2.5 shadow-xl sm:block">
            <span className="text-sm font-semibold text-cyan-300">
              React.js & TS
            </span>
          </div>

          <div className="absolute -bottom-4 left-6 z-10 hidden rounded-xl border border-green-400/20 bg-[#111c30] px-4 py-2.5 shadow-xl sm:block">
            <span className="text-sm font-semibold text-green-300">
              Node.js & MongoDB
            </span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-500 transition hover:text-cyan-400 md:block"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}


import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 lg:px-8"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let's Work <span className="text-cyan-400">Together</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400">
            Looking for a developer for your next project or interested in
            discussing an opportunity? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-[#0d1526] p-7 text-center sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
            <MessageCircle size={30} />
          </div>

          <h3 className="mt-6 text-2xl font-bold text-white">
            Have a project in mind?
          </h3>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">
            I'm open to full-time developer opportunities and freelance
            projects. Let's connect and discuss how I can contribute.
          </p>

          <a
            href="mailto:imravi1201@gmail.com?subject=Portfolio%20Enquiry"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <Mail size={19} />
            Email Me
            <Send size={16} />
          </a>

          <div className="my-9 h-px bg-white/10" />

          <p className="mb-5 text-sm text-slate-500">
            You can also find me here
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/imRavi12"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/Ravi1201"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";

const EMAIL_ADDRESS = "imravi1201@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "mailto" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill out your name, email, and message.");
      return;
    }

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as
      | string
      | undefined;

    if (formspreeEndpoint) {
      setStatus("sending");
      try {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to send message");
        }

        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        return;
      } catch {
        setStatus("error");
        setErrorMsg(
          "Could not send directly right now. Please email me at imravi1201@gmail.com."
        );
        return;
      }
    }

    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-24 lg:px-8"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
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

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1526] p-7 sm:p-9 lg:col-span-2"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
                <MessageCircle size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                Have a project in mind?
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                I'm open to full-time MERN / full-stack roles and freelance
                projects. Reach out directly or send a quick message using the
                form.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <MapPin size={16} className="shrink-0 text-cyan-400" />
                  <span>New Delhi, India · Remote & On-site</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/15"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? "Email Copied!" : EMAIL_ADDRESS}
                  </button>

                  <a
                    href={`mailto:${EMAIL_ADDRESS}?subject=Portfolio%20Enquiry`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <Mail size={16} />
                    Email App
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Connect elsewhere
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/imRavi12"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://linkedin.com/in/Ravi1201"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-[#0d1526] p-7 sm:p-9 lg:col-span-3"
          >
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-400">
              Share your role, project idea, or question and I'll respond
              promptly.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the opportunity or project..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1a] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-sm text-red-300">
                {errorMsg}
              </p>
            )}

            {status === "sent" && (
              <p className="mt-4 flex items-center gap-2 rounded-lg border border-green-400/30 bg-green-400/10 px-4 py-2.5 text-sm text-green-300">
                <Check size={16} className="shrink-0" />
                <span>
                  Message sent! Thank you for reaching out — I&apos;ll get back
                  to you soon.
                </span>
              </p>
            )}

            {status === "mailto" && (
              <p className="mt-4 rounded-lg border border-green-400/30 bg-green-400/10 px-4 py-2.5 text-sm text-green-300">
                Ready to send! If your email app didn&apos;t open automatically,
                you can copy{" "}
                <span className="font-semibold">{EMAIL_ADDRESS}</span> from the
                card on the left.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60 sm:w-auto"
            >
              <Send size={17} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

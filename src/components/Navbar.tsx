
import { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080d1a]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
            <Code2 size={22} />
          </span>
          Ravi<span className="text-cyan-400">.dev</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition hover:text-cyan-400 ${
                  isActive ? "text-cyan-400" : "text-slate-400"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="https://github.com/imRavi12"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-slate-400 transition hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/Ravi1201"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-slate-400 transition hover:text-white"
          >
            LinkedIn
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            Let's Talk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-cyan-400/40 md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#080d1a] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-lg px-2 py-2.5 text-sm font-medium transition hover:bg-white/5 hover:text-cyan-400 ${
                    isActive ? "text-cyan-400" : "text-slate-300"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="my-2 h-px bg-white/10" />

            <div className="flex items-center gap-4 py-2">
              <a
                href="https://github.com/imRavi12"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg px-2 py-2 text-sm font-medium text-slate-300 transition hover:text-cyan-400"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/in/Ravi1201"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg px-2 py-2 text-sm font-medium text-slate-300 transition hover:text-cyan-400"
              >
                LinkedIn ↗
              </a>
            </div>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex min-h-11 w-fit items-center rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

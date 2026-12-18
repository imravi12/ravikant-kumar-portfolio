
import { Code2, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d1a] px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <a
          href="#home"
          className="flex items-center gap-2 text-lg font-bold text-white"
        >
          <Code2 className="text-cyan-400" size={22} />
          Ravi<span className="text-cyan-400">.dev</span>
        </a>

        <p className="flex items-center gap-1 text-center text-sm text-slate-500">
          Built with <Heart size={14} className="fill-cyan-400 text-cyan-400" />
          using React & Tailwind CSS.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
        >
          Back to top
          <ArrowUp size={17} />
        </a>
      </div>

      <div className="mx-auto mt-7 max-w-7xl border-t border-white/5 pt-6 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Ravikant Kumar. All rights reserved.
      </div>
    </footer>
  );
}

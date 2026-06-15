"use client";
import { useEffect, useRef, useState } from "react";

const roles = [
  "Applied AI/ML Engineer",
  "Graduate ML Researcher",
  "TensorFlow Developer",
  "Cloud ML Architect",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    const current = roles[roleIdx];
    if (!deleting) {
      if (displayed.length < current.length) {
        timeout.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 55);
      } else {
        timeout.current = setTimeout(() => setDeleting(true), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout.current = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length - 1));
        }, 28);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, [displayed, deleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Blobs */}
      <div className="blob w-96 h-96 bg-neural-600/20 top-20 -left-32" />
      <div className="blob w-80 h-80 bg-volt-400/10 bottom-20 -right-20 animate-pulse-slow" />
      <div className="blob w-64 h-64 bg-neural-800/30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        {/* Status badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-volt-400/30 bg-volt-400/5 mb-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <span className="w-2 h-2 rounded-full bg-volt-400 animate-pulse" />
          <span className="text-volt-400 text-xs font-mono font-medium tracking-wider">
            OPEN TO ROLES · JACKSONVILLE FL · REMOTE/HYBRID
          </span>
        </div>

        {/* Name */}
        <h1
          className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-4 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="text-white">Neeharika</span>{" "}
          <span className="grad-text">Sompalli</span>
        </h1>

        {/* Typewriter role */}
        <div
          className={`h-10 md:h-12 flex items-center justify-center mb-6 transition-all duration-700 delay-200 ${visible ? "opacity-100" : "opacity-0"}`}
        >
          <span className="text-xl md:text-2xl font-mono text-neural-300 font-medium">
            {displayed}
            <span className="cursor" />
          </span>
        </div>

        {/* Tagline */}
        <p
          className={`text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          I build end-to-end ML systems, from raw data pipelines to cloud-deployed models,
          that move beyond notebooks into production. Currently finishing my{" "}
          <span className="text-neural-300 font-semibold">MS in Data Science @ UNF</span>, shipping research that matters.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-wrap gap-4 justify-center transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <a
            href="#projects"
            className="px-7 py-3 rounded-full bg-neural-600 hover:bg-neural-500 text-white font-semibold text-sm transition-all hover:shadow-xl hover:shadow-neural-600/30 hover:-translate-y-0.5"
          >
            View My Work →
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-full border border-neural-600/40 hover:border-neural-500 text-slate-300 hover:text-white font-semibold text-sm transition-all hover:bg-neural-900/40"
          >
            Get in Touch
          </a>
          <a
            href="https://github.com/T-Neeharika-Sompalli"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-full border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white font-semibold text-sm transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </a>
        </div>

        {/* Stats strip */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto transition-all duration-700 delay-500 ${visible ? "opacity-100" : "opacity-0"}`}
        >
          {[
            { n: "3+", label: "Cloud Certs" },
            { n: "5+", label: "ML Projects" },
            { n: "2026", label: "MS Grad" },
            { n: "NLP+CV", label: "Focus Areas" },
          ].map((s) => (
            <div
              key={s.label}
              className="neon-border rounded-xl p-4 bg-ink-800/50 text-center"
            >
              <div className="text-2xl font-bold grad-text">{s.n}</div>
              <div className="text-xs text-slate-500 mt-1 font-medium tracking-wider uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 animate-float">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-neural-500" />
        <span className="text-xs text-slate-500 font-mono">scroll</span>
      </div>
    </section>
  );
}

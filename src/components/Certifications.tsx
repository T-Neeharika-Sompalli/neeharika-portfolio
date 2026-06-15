"use client";
import { useEffect, useRef, useState } from "react";

const certs = [
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    logo: "G",
    color: "from-green-500/20 to-emerald-600/10",
    accent: "#34d399",
    desc: "Deep learning with TensorFlow across NLP, CV, and time-series tasks.",
    badge: "Google Certified",
  },
  {
    title: "Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    logo: "Az",
    color: "from-blue-500/20 to-sky-600/10",
    accent: "#60a5fa",
    desc: "AI workloads, responsible AI principles, and Azure AI services.",
    badge: "Microsoft Certified",
  },
  {
    title: "Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
    logo: "Az",
    color: "from-blue-600/20 to-indigo-600/10",
    accent: "#818cf8",
    desc: "Core data concepts, relational and non-relational data, and Azure data services.",
    badge: "Microsoft Certified",
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    logo: "AWS",
    color: "from-orange-500/20 to-amber-600/10",
    accent: "#fb923c",
    desc: "Cloud concepts, AWS architecture, security, and cost management fundamentals.",
    badge: "AWS Certified",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Forage",
    logo: "F",
    color: "from-purple-500/20 to-violet-600/10",
    accent: "#a78bfa",
    desc: "Real-world analytics workflows: data cleaning, visualization, and reporting.",
    badge: "Forage",
  },
  {
    title: "Non-Technical Skills of Effective Data Scientists",
    issuer: "DataCamp",
    logo: "DC",
    color: "from-teal-500/20 to-cyan-600/10",
    accent: "#2dd4bf",
    desc: "Communication, stakeholder management, and translating analytical findings.",
    badge: "DataCamp",
  },
  {
    title: "Data Literacy: Exploring and Describing Data",
    issuer: "DataCamp",
    logo: "DC",
    color: "from-cyan-500/20 to-sky-600/10",
    accent: "#38bdf8",
    desc: "Foundations of exploratory analysis, distributions, and descriptive statistics.",
    badge: "DataCamp",
  },
  {
    title: "AICTE Internship Certificate",
    issuer: "AICTE / EduSkills",
    logo: "AI",
    color: "from-rose-500/20 to-pink-600/10",
    accent: "#fb7185",
    desc: "Government-recognized ML internship with AWS Academy curriculum.",
    badge: "AICTE Certified",
  },
];

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="certifications" ref={ref} className="py-28 px-6 max-w-6xl mx-auto">
      <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-mono text-neural-400 tracking-widest uppercase">05 · Certifications</span>
          <div className="flex-1 h-px bg-gradient-to-r from-neural-700/50 to-transparent" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">
          Credentials that <span className="grad-text">verify depth</span>.
        </h2>
        <p className="text-slate-500 mb-10 max-w-xl text-sm">
          8 certifications spanning Google, Microsoft, AWS, and domain-specific analytics, demonstrating cloud and ML rigor.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((c, i) => (
            <div
              key={c.title}
              className={`group neon-border card-shimmer rounded-2xl p-5 bg-ink-800/60 flex flex-col gap-3 hover:-translate-y-1 transition-all duration-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {/* Logo */}
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center flex-shrink-0`}
                style={{ border: `1px solid ${c.accent}30` }}
              >
                <span className="font-bold text-xs" style={{ color: c.accent }}>
                  {c.logo}
                </span>
              </div>

              <div className="flex-1">
                <div className="text-xs font-semibold mb-1" style={{ color: c.accent }}>
                  {c.badge}
                </div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-1 group-hover:text-neural-200 transition-colors">
                  {c.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">{c.desc}</p>
              </div>

              <div className="text-xs text-slate-600 font-mono border-t border-ink-600/40 pt-2">
                {c.issuer}
              </div>
            </div>
          ))}
        </div>

        {/* Summary bar */}
        <div className="mt-10 neon-border rounded-xl p-5 bg-ink-800/40 flex flex-wrap gap-6 items-center">
          {[
            { n: "1", label: "Google Cert" },
            { n: "2", label: "Microsoft Azure Certs" },
            { n: "1", label: "AWS Cert" },
            { n: "4", label: "Domain Certs" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className="text-2xl font-bold grad-text">{s.n}</span>
              <span className="text-slate-500 text-xs">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

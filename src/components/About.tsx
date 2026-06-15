"use client";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28 px-6 max-w-6xl mx-auto">
      <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs font-mono text-neural-400 tracking-widest uppercase">01 · About</span>
          <div className="flex-1 h-px bg-gradient-to-r from-neural-700/50 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <div className="space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              From raw data to{" "}
              <span className="grad-text">deployed models</span>.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              I&apos;m a Graduate Researcher at the University of North Florida (MS Data Science, May 2026),
              working at the boundary between machine learning research and production engineering.
              My current research spans NLP, computer vision, and predictive modeling, with a focus on
              what it takes to move a prototype into the real world.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Before grad school, I built data validation pipelines at{" "}
              <span className="text-slate-200">Fluentgrid</span>, a smart-grid analytics company,
              and completed an AWS-backed ML internship certified by AICTE. Both reinforced a
              conviction: data quality and model rigor are the same problem, not two separate ones.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I&apos;m certified as a{" "}
              <span className="text-neural-300">Google TensorFlow Developer</span>,
              hold two Microsoft Azure certifications, and an AWS Cloud Practitioner badge, so cloud
              deployment is how I build, not an afterthought.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="mailto:neehasrika@gmail.com"
                className="inline-flex items-center gap-2 text-neural-400 hover:text-neural-300 text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                neehasrika@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/neeharikasompalli-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-neural-400 hover:text-neural-300 text-sm font-medium transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: quick-wins card grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: "🧠",
                title: "Deep Learning",
                desc: "Designing and training neural networks with TensorFlow for NLP and computer vision tasks.",
              },
              {
                icon: "☁️",
                title: "Cloud ML",
                desc: "Deploying production models on Azure ML and AWS SageMaker with monitoring and CI/CD.",
              },
              {
                icon: "🔬",
                title: "Research → Prod",
                desc: "Translating academic research into tested, reproducible, production-ready pipelines.",
              },
              {
                icon: "📊",
                title: "Statistical Rigor",
                desc: "Hypothesis testing, model evaluation, and interpreting results for real-world decisions.",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="neon-border card-shimmer rounded-2xl p-5 bg-ink-800/60 group"
              >
                <span className="text-2xl mb-3 block">{c.icon}</span>
                <h3 className="text-white font-semibold text-sm mb-1">{c.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

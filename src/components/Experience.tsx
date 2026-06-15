"use client";
import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    role: "Graduate Student Researcher",
    org: "University of North Florida",
    period: "Feb 2025 – May 2026",
    location: "Jacksonville, FL",
    type: "Research",
    highlights: [
      "Designing and training deep learning models (TensorFlow) across NLP, CV, and predictive modeling domains for applied research with measurable evaluation benchmarks.",
      "Built end-to-end data pipelines using Pandas, NumPy, and SQL to preprocess and validate datasets, improving downstream model data quality by eliminating roughly 15% of corrupt records.",
      "Applied hypothesis testing and statistical analysis to validate model performance across experiments, producing interpretable results for faculty and peer audiences.",
      "Exploring GenAI/LLM applications via Azure OpenAI and AWS Bedrock for research augmentation and document Q&A systems.",
    ],
    stack: ["Python", "TensorFlow", "NLP", "Computer Vision", "Azure OpenAI", "AWS Bedrock", "SQL"],
  },
  {
    role: "AI/ML Intern",
    org: "EduSkills Foundation (AICTE)",
    period: "Jul 2022 – Sep 2022",
    location: "Remote",
    type: "Internship",
    highlights: [
      "Completed the AWS Academy ML curriculum covering supervised/unsupervised learning, model evaluation, and cloud deployment, applying concepts to three hands-on project deliverables.",
      "Worked directly with Python and AWS tooling to train and evaluate ML models in a structured workflow spanning supervised, unsupervised, and ensemble methods.",
      "Earned an AICTE Internship Certificate, AWS Course Completion Certificate, and AWS Digital Badge as verified evidence of applied ML competency.",
    ],
    stack: ["Python", "AWS SageMaker", "Scikit-learn", "ML Fundamentals"],
  },
  {
    role: "Data Analyst Intern",
    org: "Fluentgrid Limited",
    period: "May 2022 – Jul 2022",
    location: "Vishakhapatnam, India",
    type: "Internship",
    highlights: [
      "Cleaned and validated large-scale smart-grid sensor datasets using Python and Excel, cutting data error rates and improving downstream reporting reliability for operational decision-making.",
      "Identified, tracked, and maintained KPIs across five concurrent projects, giving stakeholders clearer analytical focus and measurable project health signals.",
      "Documented and standardized data management and entry protocols across cross-functional teams, improving reproducibility for future analysis cycles.",
    ],
    stack: ["Python", "Excel", "SQL", "Data Validation", "KPI Analysis"],
  },
];

const typeColors: Record<string, string> = {
  Research: "bg-neural-600/20 text-neural-300 border-neural-600/30",
  Internship: "bg-volt-400/10 text-volt-400 border-volt-400/20",
};

export default function Experience() {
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
    <section id="experience" ref={ref} className="py-28 px-6 max-w-6xl mx-auto">
      <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex items-center gap-3 mb-12">
          <span className="text-xs font-mono text-neural-400 tracking-widest uppercase">03 · Experience</span>
          <div className="flex-1 h-px bg-gradient-to-r from-neural-700/50 to-transparent" />
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neural-600/60 via-neural-700/30 to-transparent hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div
                key={exp.org + exp.period}
                className={`relative flex gap-8 transition-all duration-700 ${vis ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center pt-1.5">
                  <div className="timeline-dot z-10" />
                </div>

                {/* Card */}
                <div className="flex-1 neon-border card-shimmer rounded-2xl p-6 md:p-8 bg-ink-800/60">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border mb-2 ${typeColors[exp.type]}`}
                      >
                        {exp.type}
                      </span>
                      <h3 className="text-white font-bold text-xl">{exp.role}</h3>
                      <p className="text-neural-400 font-semibold text-sm mt-0.5">{exp.org}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-400 text-sm font-mono">{exp.period}</div>
                      <div className="text-slate-600 text-xs mt-0.5">{exp.location}</div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="text-neural-500 mt-1 flex-shrink-0">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-ink-600/40">
                    {exp.stack.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education quick block */}
        <div className="mt-16">
          <h3 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-6">Education</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                degree: "M.S. Data Science",
                school: "University of North Florida",
                period: "Aug 2024 – May 2026",
                note: "Graduate Researcher · MS Data Science",
              },
              {
                degree: "B.Tech Computer Science",
                school: "KL University",
                period: "2020 – 2024",
                note: "Foundation in algorithms, data structures, and software engineering",
              },
            ].map((ed) => (
              <div
                key={ed.school}
                className="neon-border rounded-xl p-5 bg-ink-800/40 flex gap-4 items-start"
              >
                <div className="w-9 h-9 rounded-lg bg-neural-900 border border-neural-700/30 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-neural-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-9-5m9 5l9-5" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{ed.degree}</div>
                  <div className="text-neural-400 text-xs font-medium mt-0.5">{ed.school}</div>
                  <div className="text-slate-600 text-xs font-mono mt-1">{ed.period}</div>
                  <div className="text-slate-500 text-xs mt-1">{ed.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

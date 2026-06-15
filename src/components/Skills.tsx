"use client";
import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    category: "Languages & Core",
    icon: "⚙️",
    skills: [
      { name: "Python", level: 92 },
      { name: "SQL", level: 82 },
      { name: "NumPy / Pandas", level: 90 },
    ],
  },
  {
    category: "ML & Deep Learning",
    icon: "🧠",
    skills: [
      { name: "TensorFlow / Keras", level: 88 },
      { name: "Scikit-learn", level: 87 },
      { name: "NLP (HuggingFace, BERT)", level: 80 },
      { name: "Computer Vision (CNNs)", level: 78 },
    ],
  },
  {
    category: "Cloud & MLOps",
    icon: "☁️",
    skills: [
      { name: "Azure ML / Azure OpenAI", level: 82 },
      { name: "AWS SageMaker / Bedrock", level: 78 },
      { name: "Docker", level: 70 },
      { name: "MLflow", level: 72 },
    ],
  },
  {
    category: "GenAI & Emerging",
    icon: "✨",
    skills: [
      { name: "LLM Prompting & RAG", level: 76 },
      { name: "LangChain", level: 70 },
      { name: "Vector Databases", level: 65 },
      { name: "A/B Testing & Experimentation", level: 80 },
    ],
  },
];

function SkillBar({ name, level, animate }: { name: string; level: number; animate: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-slate-600 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-ink-600/60 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-neural-600 to-neural-400 transition-all duration-1000 ease-out"
          style={{ width: animate ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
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
    <section id="skills" ref={ref} className="py-28 px-6 bg-ink-800/20">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-12">
            <span className="text-xs font-mono text-neural-400 tracking-widest uppercase">04 · Skills</span>
            <div className="flex-1 h-px bg-gradient-to-r from-neural-700/50 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillGroups.map((group, i) => (
              <div
                key={group.category}
                className={`neon-border rounded-2xl p-6 bg-ink-800/60 transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="text-xl">{group.icon}</span>
                  <h3 className="text-white font-semibold text-sm tracking-wide">{group.category}</h3>
                </div>
                <div className="space-y-4">
                  {group.skills.map((s) => (
                    <SkillBar key={s.name} name={s.name} level={s.level} animate={vis} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tools cloud */}
          <div className="mt-8 neon-border rounded-2xl p-6 bg-ink-800/40">
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-4">Also fluent in</p>
            <div className="flex flex-wrap gap-2">
              {[
                "FastAPI",
                "Git & GitHub",
                "Jupyter",
                "Excel (Advanced)",
                "PowerBI",
                "Hypothesis Testing",
                "Statistical Modeling",
                "Feature Engineering",
                "Model Evaluation",
                "Data Cleaning",
                "Pipeline Design",
                "REST APIs",
              ].map((t) => (
                <span key={t} className="tag hover:border-neural-500/40 hover:text-neural-300 cursor-default transition-colors">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

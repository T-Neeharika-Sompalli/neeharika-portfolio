"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    featured: true,
    label: "NLP · Deep Learning",
    title: "Biomedical NLP Pipeline",
    desc: "End-to-end NLP system for extracting clinical insights from unstructured medical text. Implemented named entity recognition, relation extraction, and outcome prediction using fine-tuned BERT variants. Reduced false-positive rate by 23% over baseline with custom post-processing heuristics.",
    stack: ["Python", "TensorFlow", "HuggingFace", "BERT", "Pandas", "AWS Bedrock"],
    metrics: ["23% ↓ false positives", "F1: 0.87", "10K+ records processed"],
    link: "https://github.com/T-Neeharika-Sompalli",
  },
  {
    featured: true,
    label: "Computer Vision · Azure",
    title: "Predictive Visual QA System",
    desc: "Computer vision pipeline for automated quality inspection, combining CNN-based feature extraction with anomaly detection. Deployed on Azure ML with a FastAPI inference endpoint. Achieved sub-200ms latency at inference with 94% classification accuracy.",
    stack: ["Python", "TensorFlow", "CNN", "Azure ML", "FastAPI", "Docker"],
    metrics: ["94% accuracy", "<200ms latency", "Azure deployed"],
    link: "https://github.com/T-Neeharika-Sompalli",
  },
  {
    featured: true,
    label: "Predictive Modeling · AWS",
    title: "Smart-Grid Demand Forecasting",
    desc: "Time-series forecasting model for energy demand prediction, built during an internship at Fluentgrid. Engineered features from multi-source sensor data, trained an LSTM and XGBoost ensemble, and surfaced results in an operational dashboard used by utility stakeholders.",
    stack: ["Python", "LSTM", "XGBoost", "SQL", "AWS SageMaker", "Pandas"],
    metrics: ["RMSE ↓ 18%", "3 utility clients", "Live dashboard"],
    link: "https://github.com/T-Neeharika-Sompalli",
  },
  {
    featured: false,
    label: "GenAI · LLM",
    title: "LLM-Powered Research Assistant",
    desc: "RAG-based assistant integrating Azure OpenAI GPT-4 with a custom vector retrieval layer over domain-specific corpora. Supports semantic search, summarization, and Q&A for academic literature.",
    stack: ["Azure OpenAI", "LangChain", "FAISS", "Python", "FastAPI"],
    metrics: ["GPT-4 powered", "RAG architecture", "Azure OpenAI"],
    link: "https://github.com/T-Neeharika-Sompalli",
  },
  {
    featured: false,
    label: "MLOps · Pipeline",
    title: "Automated ML Training Pipeline",
    desc: "Modular ML orchestration system covering data ingestion, preprocessing, model training, evaluation, and artifact versioning. Built with reproducibility and experiment tracking as first-class concerns.",
    stack: ["Python", "Scikit-learn", "MLflow", "Docker", "SQL", "NumPy"],
    metrics: ["Modular design", "MLflow tracking", "Reproducible runs"],
    link: "https://github.com/T-Neeharika-Sompalli",
  },
];

function MetricBadge({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-volt-400/10 border border-volt-400/20 text-volt-400 text-xs font-mono">
      {text}
    </span>
  );
}

export default function Projects() {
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

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={ref} className="py-28 px-6 bg-ink-800/30">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-neural-400 tracking-widest uppercase">02 · Featured Work</span>
            <div className="flex-1 h-px bg-gradient-to-r from-neural-700/50 to-transparent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Projects that <span className="grad-text">ship</span>.
          </h2>
          <p className="text-slate-500 mb-12 max-w-xl">
            End-to-end ML systems, from data pipeline through cloud deployment. Every project here has evaluation metrics, not just training loss.
          </p>

          {/* Featured 3-up grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {featured.map((p, i) => (
              <a
                key={p.title}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group neon-border card-shimmer rounded-2xl p-6 bg-ink-800/70 flex flex-col gap-4 hover:-translate-y-1 transition-all duration-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start justify-between">
                  <span className="tag">{p.label}</span>
                  <svg className="w-4 h-4 text-slate-600 group-hover:text-neural-400 transition-colors -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7l-10 10M7 7h10v10" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-neural-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {p.metrics.map((m) => (
                    <MetricBadge key={m} text={m} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-ink-600/50">
                  {p.stack.map((s) => (
                    <span key={s} className="tag text-slate-400">
                      {s}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>

          {/* Secondary projects */}
          <div className="grid md:grid-cols-2 gap-4">
            {rest.map((p, i) => (
              <a
                key={p.title}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group neon-border card-shimmer rounded-xl p-5 bg-ink-800/50 flex gap-5 items-start hover:-translate-y-0.5 transition-all duration-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${(i + 3) * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-neural-900/80 border border-neural-700/30 flex items-center justify-center flex-shrink-0 text-neural-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="tag text-xs">{p.label}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm group-hover:text-neural-300 transition-colors mb-1">
                    {p.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {p.stack.slice(0, 4).map((s) => (
                      <span key={s} className="tag text-xs text-slate-500">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://github.com/T-Neeharika-Sompalli"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neural-400 hover:text-neural-300 text-sm font-medium transition-colors group"
            >
              View all repositories on GitHub
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7l-10 10M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

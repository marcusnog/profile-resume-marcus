"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    year: "2017",
    title: "Início da Jornada",
    desc: "Primeiros passos com Java e desenvolvimento web. Descobrindo a magia do código.",
    icon: "🚀",
  },
  {
    year: "2019",
    title: "Fullstack de Verdade",
    desc: "Node.js e React entraram no stack. Projetos complexos em produção com milhares de usuários.",
    icon: "⚡",
  },
  {
    year: "2020",
    title: "Expanding Horizons",
    desc: "Python para data science e automações. C# e .NET para sistemas enterprise. Cloud com AWS.",
    icon: "☁️",
  },
  {
    year: "2022",
    title: "Arquitetura & Liderança",
    desc: "Microsserviços, DDD, arquitetura event-driven. Mentoria de times e code reviews.",
    icon: "🏗️",
  },
  {
    year: "2024+",
    title: "AI-Augmented Dev",
    desc: "Integrando IA em produtos reais. Building with LLMs, RAG pipelines e AI agents.",
    icon: "🤖",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-card/30 to-dark pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-primary text-sm tracking-[0.3em] uppercase">
            01. about_me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Quem é{" "}
            <span className="gradient-text">Antonio Marcus?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card p-8 neon-border">
              <div className="font-mono text-xs text-slate-500 mb-4">
                {"// antonio_marcus.json"}
              </div>
              <pre className="font-mono text-sm text-slate-300 leading-relaxed overflow-x-auto">
{`{
  "nome": "Antonio Marcus Nogueira
           Chaves Filho",
  "role": "Fullstack Developer",
  "experiencia": "7+ anos",
  "localização": "Brasil 🇧🇷",
  "disponível": true,
  "stacks": [
    "Java", "Python",
    "Node.js", "C#"
  ],
  "paixões": [
    "Código limpo",
    "Arquitetura elegante",
    "Resolver problemas difíceis",
    "Café ☕"
  ]
}`}
              </pre>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-5 text-slate-300 leading-relaxed"
          >
            <p className="text-lg">
              Sou desenvolvedor fullstack com{" "}
              <span className="text-primary font-semibold">mais de 7 anos</span>{" "}
              de experiência construindo sistemas que realmente funcionam — em escala,
              com qualidade e maintainability.
            </p>
            <p>
              Minha jornada passou por{" "}
              <span className="text-secondary font-medium">Java enterprise</span>,{" "}
              <span className="text-primary font-medium">APIs Python de alta performance</span>,{" "}
              <span className="text-accent font-medium">arquiteturas Node.js</span> e{" "}
              <span className="text-green-400 font-medium">sistemas .NET robustos</span>.
              Não sou um dev de uma stack só — sou um{" "}
              <strong className="text-white">problem solver</strong> que escolhe
              a ferramenta certa para cada trabalho.
            </p>
            <p>
              Atualmente fascinado pela fronteira de IA + desenvolvimento de software.
              Construindo produtos onde LLMs e agentes de IA amplificam capacidades humanas.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Open Source", "Clean Code", "DDD", "TDD", "Microservices"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary border border-primary/20 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold text-slate-300">
            Minha <span className="gradient-text">Jornada</span>
          </h3>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent hidden md:block" />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                className={`flex items-center gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="glass-card p-5 inline-block text-left max-w-sm neon-border hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{item.icon}</span>
                      <span className="font-mono text-primary text-sm">{item.year}</span>
                    </div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex w-4 h-4 rounded-full bg-primary shadow-[0_0_12px_rgba(0,212,255,0.8)] flex-shrink-0 z-10" />

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

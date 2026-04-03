"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Sistema de Gestão Financeira",
    desc: "Plataforma completa de gestão financeira para PMEs com dashboards em tempo real, conciliação bancária automática e relatórios fiscais.",
    tags: ["Java", "Spring Boot", "React", "PostgreSQL", "Redis", "Docker"],
    icon: "💰",
    status: "Em Produção",
    highlight: "10k+ transações/dia",
    color: "#00d4ff",
  },
  {
    title: "API de Machine Learning",
    desc: "Pipeline de ML para classificação e predição com endpoints REST de alta performance, treinamento automatizado e monitoramento de modelos.",
    tags: ["Python", "FastAPI", "scikit-learn", "Docker", "AWS", "MongoDB"],
    icon: "🤖",
    status: "Em Produção",
    highlight: "<50ms latência",
    color: "#7c3aed",
  },
  {
    title: "Plataforma de E-commerce",
    desc: "Solução multi-tenant de e-commerce com microservices, gateway de pagamento, gestão de estoque e sistema de notificações em tempo real.",
    tags: ["Node.js", "NestJS", "Next.js", "Kafka", "PostgreSQL", "AWS"],
    icon: "🛒",
    status: "Em Produção",
    highlight: "Multi-tenant",
    color: "#f59e0b",
  },
  {
    title: "ERP Corporativo",
    desc: "Sistema ERP completo para empresa industrial com módulos de RH, estoque, financeiro e relatórios gerenciais com BI integrado.",
    tags: ["C#", "ASP.NET Core", "Angular", "SQL Server", "Azure", "PowerBI"],
    icon: "🏭",
    status: "Em Produção",
    highlight: "500+ usuários",
    color: "#22c55e",
  },
  {
    title: "Sistema de Autenticação SSO",
    desc: "Solução de Single Sign-On empresarial com OAuth2, SAML, MFA e integração com Active Directory para múltiplas aplicações.",
    tags: ["Java", "Spring Security", "OAuth2", "SAML", "PostgreSQL", "Docker"],
    icon: "🔐",
    status: "Em Produção",
    highlight: "50+ apps integradas",
    color: "#ef4444",
  },
  {
    title: "AI Chat Platform",
    desc: "Plataforma de atendimento com IA integrando LLMs, RAG com base de conhecimento customizada e analytics de conversas.",
    tags: ["Python", "LangChain", "Next.js", "PostgreSQL", "Pinecone", "OpenAI"],
    icon: "💬",
    status: "Em Produção",
    highlight: "RAG + LLMs",
    color: "#06b6d4",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card p-6 cursor-pointer group relative overflow-hidden"
      style={{
        border: `1px solid ${hovered ? project.color + "40" : "rgba(30,41,59,1)"}`,
        transition: "all 0.3s ease",
        boxShadow: hovered ? `0 0 30px ${project.color}20` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Glow orb on hover */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl"
        style={{ background: project.color }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <span className="text-3xl">{project.icon}</span>
          <div className="flex flex-col items-end gap-1">
            <span
              className="px-2 py-0.5 text-xs font-mono rounded-full"
              style={{
                background: project.color + "20",
                color: project.color,
                border: `1px solid ${project.color}40`,
              }}
            >
              {project.status}
            </span>
            <span className="text-xs text-slate-500 font-mono">{project.highlight}</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-opacity-90">
          {project.title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-mono bg-slate-800 text-slate-400 rounded border border-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-28 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-card/20 to-dark pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-primary text-sm tracking-[0.3em] uppercase">
            03. projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Projetos <span className="gradient-text">em Produção</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Sistemas reais, em produção, resolvendo problemas reais de negócio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 font-mono text-sm">
            {"// e muito mais projetos que não posso mostrar por NDA 🤫"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Backend",
    icon: "⚙️",
    color: "from-primary to-blue-600",
    glow: "rgba(0,212,255,0.3)",
    skills: [
      { name: "Java / Spring Boot", level: 95, years: "7 anos" },
      { name: "Python / FastAPI / Django", level: 90, years: "6 anos" },
      { name: "Node.js / NestJS", level: 92, years: "6 anos" },
      { name: "C# / .NET / ASP.NET Core", level: 85, years: "5 anos" },
      { name: "REST APIs & GraphQL", level: 96, years: "7 anos" },
      { name: "Microservices & DDD", level: 88, years: "4 anos" },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-secondary to-purple-800",
    glow: "rgba(124,58,237,0.3)",
    skills: [
      { name: "React / Next.js", level: 90, years: "5 anos" },
      { name: "TypeScript", level: 88, years: "4 anos" },
      { name: "Angular", level: 78, years: "3 anos" },
      { name: "Three.js / WebGL", level: 72, years: "2 anos" },
      { name: "Tailwind CSS", level: 93, years: "3 anos" },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    color: "from-green-500 to-emerald-700",
    glow: "rgba(34,197,94,0.3)",
    skills: [
      { name: "PostgreSQL", level: 92, years: "6 anos" },
      { name: "MySQL", level: 90, years: "7 anos" },
      { name: "MongoDB", level: 85, years: "5 anos" },
      { name: "Redis", level: 82, years: "4 anos" },
      { name: "Elasticsearch", level: 75, years: "3 anos" },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: "☁️",
    color: "from-accent to-orange-600",
    glow: "rgba(245,158,11,0.3)",
    skills: [
      { name: "Docker / Kubernetes", level: 87, years: "4 anos" },
      { name: "AWS (EC2, S3, Lambda, RDS)", level: 85, years: "4 anos" },
      { name: "CI/CD (GitHub Actions)", level: 88, years: "4 anos" },
      { name: "Linux / Bash", level: 92, years: "7 anos" },
      { name: "Terraform", level: 72, years: "2 anos" },
    ],
  },
];

function SkillBar({
  name,
  level,
  years,
  color,
  delay,
}: {
  name: string;
  level: number;
  years: string;
  color: string;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="text-slate-500 text-xs font-mono">{years}</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ boxShadow: `0 0 8px currentColor` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-28 px-4 relative">
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-primary text-sm tracking-[0.3em] uppercase">
            02. tech_stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Minhas <span className="gradient-text">Habilidades</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Construído ao longo de 7+ anos de projetos reais, aprendizado constante e muito código em produção.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.15 }}
              className="glass-card p-7 hover:border-primary/30 transition-all duration-300 group"
              style={{ boxShadow: `0 0 0 0 ${cat.glow}` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 30px ${cat.glow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 0 ${cat.glow}`;
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                <div className={`ml-auto h-0.5 flex-1 bg-gradient-to-r ${cat.color} opacity-40`} />
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    color={cat.color}
                    delay={0.3 + ci * 0.1 + si * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 text-sm mb-4 font-mono">
            {"// também trabalhei com"}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "RabbitMQ", "Kafka", "gRPC", "WebSockets", "JWT", "OAuth2",
              "Prisma", "Hibernate", "Flyway", "Liquibase", "Jest", "JUnit",
              "Git", "GitHub", "GitLab", "Jira", "Scrum", "Kanban",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-mono bg-slate-800/60 text-slate-400 border border-slate-700 rounded-md hover:border-primary/40 hover:text-primary transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const links = [
  {
    icon: "📧",
    label: "Email",
    value: "marcusnogueira2105@gmail.com",
    href: "mailto:marcusnogueira2105@gmail.com",
    color: "#00d4ff",
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "linkedin.com/in/marcus-nogueira-544b0117b",
    href: "https://www.linkedin.com/in/marcus-nogueira-544b0117b/",
    color: "#0077b5",
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "github.com/marcusnog",
    href: "https://github.com/marcusnog",
    color: "#e2e8f0",
  },
  {
    icon: "📱",
    label: "WhatsApp",
    value: "Disponível para projetos",
    href: "#",
    color: "#25d366",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-28 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-primary text-sm tracking-[0.3em] uppercase">
            05. contact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Vamos <span className="gradient-text">Trabalhar Juntos</span>?
          </h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto">
            Aberto a projetos freelance, oportunidades CLT/PJ e parcerias interessantes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-5 flex items-center gap-4 group hover:border-opacity-50 transition-all duration-300 cursor-pointer"
              style={{
                borderColor: "rgba(30,41,59,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = link.color + "50";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${link.color}15`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(30,41,59,1)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <span className="text-2xl">{link.icon}</span>
              <div>
                <div className="text-xs text-slate-500 font-mono">{link.label}</div>
                <div className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors">
                  {link.value}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center border-t border-dark-border pt-12 mt-12"
        >
          <p className="text-slate-600 font-mono text-sm">
            Feito com ☕ e{" "}
            <span className="text-primary">React Three Fiber</span> +{" "}
            <span className="text-secondary">21st-sdk</span> +{" "}
            <span className="text-accent">Next.js</span>
            <br />
            <span className="text-slate-700">© 2024 Antonio Marcus Nogueira Chaves Filho</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

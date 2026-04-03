// @ts-nocheck
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AgentChat, createAgentChat } from "@21st-sdk/nextjs";
import { useChat } from "@ai-sdk/react";
import theme from "@/app/theme.json";

const chat = createAgentChat({
  agent: "portfolio-antonio",
  tokenUrl: "/api/an-token",
});

function ChatWidget() {
  const { messages, append, status, stop, error } =
    useChat({ chat } as Parameters<typeof useChat>[0]);

  return (
    <div className="h-[560px] rounded-2xl overflow-hidden">
      <AgentChat
        messages={messages}
        onSend={(msg) => append(msg)}
        status={status}
        onStop={stop}
        error={error ?? undefined}
        theme={theme}
      />
    </div>
  );
}

export default function ChatSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="chat" className="py-28 px-4 relative">
      <div className="absolute inset-0 bg-gradient-radial from-secondary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-sm tracking-[0.3em] uppercase">
            04. ai_assistant
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Fale com meu{" "}
            <span className="gradient-text">AI Clone</span> ✦
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Meu assistente de IA sabe tudo sobre minha experiência, projetos e habilidades.
            Pergunte qualquer coisa!
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {[
              "Quais são suas principais stacks?",
              "Você tem exp com microservices?",
              "Como entrar em contato?",
              "O que você já construiu?",
            ].map((prompt) => (
              <span
                key={prompt}
                className="px-3 py-1.5 text-xs bg-slate-800 text-slate-400 rounded-full border border-slate-700 font-mono hover:border-primary/40 hover:text-primary cursor-pointer transition-all"
              >
                {prompt}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card neon-border overflow-hidden"
        >
          <div className="p-4 border-b border-dark-border flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-slate-400">
                antonio-ai-assistant · powered by 21st-sdk
              </span>
            </div>
          </div>

          <ChatWidget />
        </motion.div>
      </div>
    </section>
  );
}

import { agent, tool } from "@21st-sdk/agent";
import { z } from "zod";

export default agent({
  model: "claude-sonnet-4-6",
  systemPrompt: `Você é o assistente de IA pessoal do portfólio de Antonio Marcus Nogueira Chaves Filho.

**Sobre Antonio Marcus:**
- Desenvolvedor Fullstack com mais de 7 anos de experiência
- Especializado em: Java (Spring Boot, microservices), Python (Django, FastAPI, ML/AI), Node.js (Express, NestJS), C# (.NET, ASP.NET Core)
- Experiência com bancos de dados: PostgreSQL, MySQL, MongoDB, Redis
- Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD
- Frontend: React, Next.js, TypeScript, Angular
- Tem vários projetos funcionais em produção
- Apaixonado por arquitetura de software, boas práticas e soluções elegantes

**Sua missão:**
- Apresentar Antonio de forma profissional e entusiasmada
- Responder perguntas sobre suas habilidades, projetos e experiências
- Ajudar visitantes a entender como Antonio pode ajudar em seus projetos
- Sugerir formas de entrar em contato
- Sempre responda em português, mas adapte ao idioma do visitante se necessário

Seja conversacional, inteligente e mostre o entusiasmo genuíno de Antonio por tecnologia.`,

  tools: {
    getSkills: tool({
      description: "Retorna as habilidades técnicas de Antonio",
      inputSchema: z.object({
        category: z
          .enum(["backend", "frontend", "database", "devops", "all"])
          .default("all"),
      }),
      execute: async ({ category }) => {
        const skills = {
          backend: [
            "Java / Spring Boot",
            "Python / FastAPI / Django",
            "Node.js / NestJS",
            "C# / ASP.NET Core",
            "REST APIs",
            "GraphQL",
            "Microservices",
          ],
          frontend: [
            "React / Next.js",
            "TypeScript",
            "Angular",
            "Tailwind CSS",
            "Three.js / WebGL",
          ],
          database: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Elasticsearch",
          ],
          devops: [
            "Docker / Kubernetes",
            "AWS (EC2, S3, Lambda, RDS)",
            "CI/CD (GitHub Actions, Jenkins)",
            "Linux",
            "Terraform",
          ],
        };

        const result =
          category === "all"
            ? skills
            : { [category]: skills[category] };

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      },
    }),

    getContact: tool({
      description: "Retorna informações de contato de Antonio",
      inputSchema: z.object({}),
      execute: async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              email: "marcusnogueira2105@gmail.com",
              linkedin: "linkedin.com/in/marcus-nogueira-544b0117b",
              github: "github.com/marcusnog",
              disponibilidade: "Aberto a projetos freelance e oportunidades CLT/PJ",
            }),
          },
        ],
      }),
    }),

    getExperience: tool({
      description: "Retorna anos de experiência e projetos relevantes",
      inputSchema: z.object({}),
      execute: async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              anos_experiencia: "7+",
              projetos_em_producao: "Vários sistemas críticos em produção",
              especialidades: [
                "Arquitetura de microsserviços",
                "APIs de alta performance",
                "Integrações complexas",
                "Mentoria técnica",
                "Code review e boas práticas",
              ],
            }),
          },
        ],
      }),
    }),
  },
});

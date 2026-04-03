import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antonio Marcus | Fullstack Developer",
  description:
    "Portfolio de Antonio Marcus Nogueira Chaves Filho — Desenvolvedor Fullstack com +7 anos de experiência em Java, Python, Node.js, C# e muito mais.",
  keywords: ["fullstack", "developer", "java", "python", "nodejs", "csharp", "portfolio"],
  authors: [{ name: "Antonio Marcus Nogueira Chaves Filho" }],
  openGraph: {
    title: "Antonio Marcus | Fullstack Developer",
    description: "Desenvolvedor Fullstack com +7 anos de experiência",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="bg-dark text-white antialiased">{children}</body>
    </html>
  );
}

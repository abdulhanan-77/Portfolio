import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Abdul Hanan | Full Stack AI Developer",
  description: "Full Stack AI Developer specializing in Generative AI, AI Agents, RAG Systems, and Voice AI. Building scalable, production-ready AI solutions.",
  keywords: ["AI Developer", "Generative AI", "LangChain", "AI Agents", "RAG", "Python", "FastAPI", "Next.js"],
  authors: [{ name: "Syed Abdul Hanan" }],
  openGraph: {
    title: "Syed Abdul Hanan | Full Stack AI Developer",
    description: "Full Stack AI Developer specializing in Generative AI, AI Agents, RAG Systems, and Voice AI.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

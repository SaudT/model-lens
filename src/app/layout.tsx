import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ModelLens — Learn LLMs, compare models, understand costs",
  description:
    "A beginner-friendly guide to language models: practical lessons, current model profiles, recorded comparisons, token exploration, and a bring-your-own-key sandbox.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

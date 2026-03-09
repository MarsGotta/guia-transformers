import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Guia NLP - Transformers y Question Answering",
  description:
    "Guia interactiva sobre Modelos de Texto Basados en Transformers y sus Aplicaciones en NLP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

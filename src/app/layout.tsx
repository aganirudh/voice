import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoiceAI SDR — AI-Powered Sales Qualification Agent",
  description:
    "Transform your sales pipeline with an AI Voice SDR that qualifies leads instantly through real-time conversations, structured qualification, and intelligent scoring.",
  keywords: [
    "AI SDR",
    "Voice AI",
    "Sales Qualification",
    "Lead Scoring",
    "Conversational AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anjali Patel | Frontend Software Developer",
  description:
    "Frontend Software Developer with 10 years of IT experience, specializing in React.js, JavaScript, TypeScript, Next.js, UI/UX, GraphQL, REST APIs, and modern enterprise web applications.",
  authors: [{ name: "Anjali Patel" }],
  creator: "Anjali Patel",
  publisher: "Anjali Patel",
  metadataBase: new URL("https://anjalipatel.dev"),
  alternates: {
    canonical: "https://anjalipatel.dev",
  },
  openGraph: {
    title: "Anjali Patel | Frontend Software Developer",
    description:
      "Frontend Software Developer with 10 years of IT experience, specializing in React.js, JavaScript, TypeScript, Next.js, UI/UX, GraphQL, REST APIs, and modern enterprise web applications.",
    url: "https://anjalipatel.dev",
    siteName: "Anjali Patel | Frontend Software Developer",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Anjali Patel | Frontend Software Developer",
    description:
      "Frontend Software Developer with 10 years of IT experience, specializing in React.js, JavaScript, TypeScript, Next.js, UI/UX, GraphQL, REST APIs, and modern enterprise web applications.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

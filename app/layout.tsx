import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ijassandhu.vercel.app"),
  title: "Jaskeerat Singh | AI Engineer · MCP & Claude Integrations",
  description:
    "AI Engineer connecting Claude to the systems companies run on (email, calls and ERP) over MCP, with OAuth and role-based access. One of three engineers building AskCruz, live at three companies in the US and Canada.",
  keywords: [
    "Jaskeerat Singh",
    "AI Engineer",
    "MCP",
    "Model Context Protocol",
    "Claude",
    "Enterprise AI",
    "OAuth",
    "Document AI",
    "AskCruz",
    "Python",
    "Freelance AI Engineer",
  ],
  authors: [{ name: "Jaskeerat Singh" }],
  openGraph: {
    title: "Jaskeerat Singh | AI Engineer · MCP & Claude Integrations",
    description:
      "I build production AI that works on a company's real data: connected to email, calls and ERP, with access control from day one. Open to AI Engineer roles and freelance projects.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaskeerat Singh | AI Engineer · MCP & Claude Integrations",
    description:
      "I build production AI that works on a company's real data: connected to email, calls and ERP, with access control from day one. Open to AI Engineer roles and freelance projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

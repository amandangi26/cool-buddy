import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "AI Study Buddy — Your Personal AI Learning Companion",
    template: "%s | AI Study Buddy",
  },
  description:
    "Personalised AI learning companion by Vasudev AI. Set up your learning profile, organise your study goals, and build active learning habits.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3730a3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col bg-[var(--surface-page)] text-[var(--ink-primary)]">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

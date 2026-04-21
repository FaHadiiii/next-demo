import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import Navigation from "@/components/Navigation";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Learning Skeleton",
  description: "A clean, functional demo for Next.js concepts",
};

/**
 * RootLayout is a Server Component by default.
 * It wraps the entire application.
 * 
 * NEXT.JS CONCEPT: Layouts
 * Layouts preserve state on navigation and don't re-render.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", geistSans.variable, geistMono.variable)}>
      <body className="min-h-screen bg-background text-foreground selection:bg-primary/20">
        <QueryProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1 flex flex-col gap-8 max-w-5xl mx-auto px-6 py-12 w-full">
              {children}
            </main>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}

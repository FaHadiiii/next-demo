import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * Home Page (Server Component)
 * 
 * NEXT.JS CONCEPT: Server Components (RSC)
 * By default, all components in the App Router are Server Components.
 * They are rendered on the server, resulting in smaller bundle sizes
 * and better performance. This page is purely informational and
 * doesn't need any client-side interactivity.
 */
export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Architecture Overview
        </h1>
        <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
          A baseline skeleton for Next.js applications implementing the App Router, 
          Server Components, and TanStack Query for client-side state management.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FeatureCard 
          title="App Router & Routing" 
          description="Standard directory-based routing. Folders define routes, and page.tsx files handle the UI."
          label="Next.js Core"
        />
        <FeatureCard 
          title="Server Components" 
          description="Components rendered on the server to reduce client-side bundle size and improve performance."
          label="RSC"
        />
        <FeatureCard 
          title="Client Components" 
          description="Interactive layers using hooks and browser APIs, explicitly marked with 'use client'."
          label="Hydration"
        />
        <FeatureCard 
          title="TanStack Query" 
          description="Standard asynchronous state management for React. Handles caching, revalidation, and loading states."
          label="State"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>
            Navigate through the examples to see how data flows between the server and the client.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground leading-relaxed">
          The <strong>Posts</strong> page demonstrates server-side data fetching directly in the component body. 
          Individual post views combine server-rendered content with client-side comment threads managed by TanStack Query.
        </CardContent>
      </Card>
    </div>
  );
}

function FeatureCard({ title, description, label }: { title: string, description: string, label: string }) {
  return (
    <Card className="hover:bg-muted/50 transition-colors cursor-default border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
          <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0">
            {label}
          </Badge>
        </div>
        <CardDescription className="text-sm leading-relaxed text-muted-foreground/80 mt-2">
          {description}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

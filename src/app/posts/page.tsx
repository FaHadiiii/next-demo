import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Post {
  id: number;
  title: string;
  body: string;
}

/**
 * PostsPage (Server Component)
 * 
 * NEXT.JS CONCEPT: Server-Side Data Fetching
 * Notice how this component is 'async'. We can fetch data directly
 * in the component body. This data is fetched on the server during
 * request time (or build time for static routes).
 */
export default async function PostsPage() {
  // NEXT.JS CONCEPT: Extended Fetch API
  // Next.js patches the native fetch to provide caching and revalidation.
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
  
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  const posts: Post[] = await response.json();

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Latest Posts</h1>
          <Badge variant="secondary" className="text-[10px] font-mono">SERVER FETCH</Badge>
        </div>
        <p className="text-sm text-muted-foreground max-w-xl">
          Content fetched on the server during request time. Demonstrating the baseline performance of Server Components.
        </p>
      </header>

      <div className="grid gap-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/posts/${post.id}`} className="block group">
            <Card className="group-hover:bg-muted/50 transition-colors border-border ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-ring">
              <CardHeader className="py-4">
                <CardTitle className="text-base font-semibold group-hover:text-foreground transition-colors capitalize">
                  {post.title}
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground/80 line-clamp-1 mt-1">
                  {post.body}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

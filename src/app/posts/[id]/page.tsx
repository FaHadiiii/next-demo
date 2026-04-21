import Link from 'next/link';
import Comments from '@/components/Comments';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

/**
 * PostPage (Server Component)
 * 
 * NEXT.JS CONCEPT: Dynamic Routing
 * The folder name [id] allows us to capture the ID from the URL.
 * It is passed to the component as a prop: { params: { id: string } }.
 */
export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  
  if (!response.ok) {
    return (
      <div className="py-20 flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <Button asChild variant="link">
          <Link href="/posts">Return to posts</Link>
        </Button>
      </div>
    );
  }

  const post: Post = await response.json();

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <Button variant="ghost" size="sm" asChild className="-ml-3 w-fit text-muted-foreground">
          <Link href="/posts" className="inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Back to posts
          </Link>
        </Button>

        <article className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0">
                Route Type: Dynamic
              </Badge>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground capitalize leading-tight">
              {post.title}
            </h1>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {post.body}
          </p>
        </article>
      </div>

      <Separator />

      <section className="flex flex-col gap-8">
        <Comments postId={parseInt(id)} />
      </section>
    </div>
  );
}

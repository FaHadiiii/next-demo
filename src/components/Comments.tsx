'use client';

import { useQuery } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

/**
 * Comments Component (Client Component)
 * 
 * NEXT.JS CONCEPT: Client Components & TanStack Query
 * We use 'use client' because we use 'useQuery', which is a hook
 * that relies on React state and effects.
 */
export default function Comments({ postId }: { postId: number }) {
  // NEXT.JS CONCEPT: State Management with TanStack Query
  // We fetch comments on the client to show dynamic loading and
  // benefit from React Query's caching and background updates.
  const { data: comments, isLoading, error } = useQuery<Comment[]>({
    queryKey: ['comments', postId],
    queryFn: async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Comments</h3>
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-border/50">
              <CardContent className="p-4 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="size-8 rounded-full" />
                  <div className="flex flex-col gap-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-2 w-32" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="text-sm text-destructive">Failed to load comments.</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h3 className="text-lg font-bold text-foreground">Comments</h3>
        <Badge variant="secondary" className="text-[10px] font-mono">CLIENT FETCH</Badge>
      </div>
      
      <div className="flex flex-col gap-4">
        {comments?.map((comment) => (
          <Card key={comment.id} className="border-border bg-card/30">
            <CardContent className="p-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="size-8 border border-border">
                  <AvatarFallback className="text-[10px] font-bold bg-muted text-muted-foreground uppercase">
                    {comment.email.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-foreground capitalize">{comment.name}</span>
                  <span className="text-[11px] text-muted-foreground font-medium">{comment.email}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground/90 leading-relaxed">
                {comment.body}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

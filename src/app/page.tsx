import Link from 'next/link';
import { Bot, ArrowRight, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="mt-4 text-3xl font-headline">
            Welcome to Feedback Flow
          </CardTitle>
          <CardDescription className="mt-2 text-lg">
            Create your own quiz to get personalized, AI-powered feedback from your friends.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <p className="mb-6 text-center text-muted-foreground">
            Your journey to self-improvement starts here. Let's begin!
          </p>
          <Button asChild className="w-full max-w-xs" size="lg">
            <Link href="/create">
              <PlusCircle className="mr-2 h-5 w-5" />
              Create a New Quiz
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}

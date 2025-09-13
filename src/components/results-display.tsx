"use client";

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuiz } from '@/hooks/use-quiz';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export function ResultsDisplay() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { answers, clearAnswers, isLoaded: answersLoaded } = useQuiz();

 useEffect(() => {
    // We still need to make sure there are answers, otherwise this page was accessed directly.
    const data = searchParams.get('data');
    if (!data || (answersLoaded && Object.keys(answers).length === 0)) {
        router.replace('/');
    }
  }, [searchParams, router, answers, answersLoaded]);

  const handleCreateOwnQuiz = () => {
    clearAnswers();
    router.push('/create');
  };

  return (
    <Card className="w-full max-w-2xl shadow-2xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-3xl font-headline">Quiz Submitted!</CardTitle>
        <CardDescription>
          Your responses have been recorded.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[100px] flex items-center justify-center">
         <p className="text-muted-foreground">Thank you for your feedback!</p>
      </CardContent>
      <CardFooter className="flex-col items-center gap-4 border-t px-6 py-4">
        <Button onClick={handleCreateOwnQuiz} size="lg" className="w-full max-w-xs">
          <PlusCircle className="mr-2 h-4 w-4" />
          Make Your Own Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}

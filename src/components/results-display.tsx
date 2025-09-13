"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuiz } from '@/hooks/use-quiz';
import { getPersonalizedFeedback } from '@/ai/flows/personalized-feedback';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Bot, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { type Question } from '@/lib/types';

export function ResultsDisplay() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { answers, clearAnswers, isLoaded: answersLoaded } = useQuiz();
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

 useEffect(() => {
    const data = searchParams.get('data');
    if (data) {
      try {
        const decoded = decodeURIComponent(atob(data));
        const quizData = JSON.parse(decoded);
        if (quizData.questions) {
          setQuestions(quizData.questions);
        }
      } catch (error) {
        console.error("Failed to parse quiz data for results:", error);
        router.push('/');
      }
    } else {
        router.push('/');
    }
  }, [searchParams, router]);

  useEffect(() => {
    if (answersLoaded && questions.length > 0) {
      if (Object.keys(answers).length === 0) {
        // No answers, redirect to home
        router.replace('/');
        return;
      }
      
      const fetchFeedback = async () => {
        setIsLoading(true);
        setError('');
        try {
          const result = await getPersonalizedFeedback({ answers, questions });
          if (result.feedback) {
            setFeedback(result.feedback);
          } else {
            throw new Error('No feedback received.');
          }
        } catch (e) {
          console.error(e);
          const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
          setError('Failed to generate feedback. Please try again.');
          toast({
            variant: "destructive",
            title: "Error",
            description: `Could not generate feedback: ${errorMessage}`,
          });
        } finally {
          setIsLoading(false);
        }
      };

      fetchFeedback();
    }
  }, [answersLoaded, answers, questions, router, toast]);

  const handleTryAgain = () => {
    clearAnswers();
    router.push('/');
  };

  return (
    <Card className="w-full max-w-2xl shadow-2xl">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <Bot className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-3xl font-headline">Your Personalized Feedback</CardTitle>
        <CardDescription>
          Here's an AI-generated analysis based on your responses.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[250px] space-y-4 px-6 py-8">
        {isLoading && questions.length > 0 ? (
          <>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="mt-4 h-4 w-full" />
            <Skeleton className="h-4 w-3/5" />
          </>
        ) : error ? (
           <div className="text-center text-destructive">
            <p>{error}</p>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none text-foreground">
             {feedback.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-center gap-4 border-t px-6 py-4">
        <Button onClick={handleTryAgain} size="lg" className="w-full max-w-xs">
          <RefreshCw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
        <p className="text-xs text-muted-foreground">Note: This is AI-generated advice and not a substitute for professional help.</p>
      </CardFooter>
    </Card>
  );
}

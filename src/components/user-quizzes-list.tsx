"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { type Quiz } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileQuestion, Eye, BarChart2, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

export function UserQuizzesList() {
  const [quizzes, setQuizzes] = useLocalStorage<Quiz[]>('quizzes', []);
  const [isMounted, setIsMounted] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getQuizLink = (quiz: Quiz) => {
    if (typeof window === 'undefined') return '';
    const quizData = { questions: quiz.questions };
    const base64Quiz = btoa(encodeURIComponent(JSON.stringify(quizData)));
    return `${window.location.origin}/quiz?data=${base64Quiz}`;
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied!",
        description: "The quiz link has been copied to your clipboard.",
      });
    }, () => {
      toast({
        variant: "destructive",
        title: "Failed to Copy",
        description: "Could not copy the link. Please copy it manually.",
      });
    });
  }

  if (!isMounted) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Quizzes</CardTitle>
                <CardDescription>
                Quizzes you've created will appear here.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>Loading quizzes...</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Quizzes</CardTitle>
        <CardDescription>
          Quizzes you've created will appear here.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {quizzes.length === 0 ? (
          <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
            <FileQuestion className="mx-auto h-12 w-12" />
            <h3 className="mt-4 text-lg font-semibold">No Quizzes Yet</h3>
            <p className="mt-2">
              Click on the "Create New Quiz" tab to get started.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {quizzes.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((quiz) => (
              <li key={quiz.id} className="p-4 border rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h4 className="font-semibold text-lg">{quiz.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    Created {formatDistanceToNow(new Date(quiz.createdAt), { addSuffix: true })} &middot; {quiz.questions.length} questions
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/create?quizId=${quiz.id}`}>
                      <Eye className="mr-2 h-4 w-4" /> Edit
                    </Link>
                  </Button>
                   <Button variant="outline" size="sm" onClick={() => copyToClipboard(getQuizLink(quiz))}>
                      <Share2 className="mr-2 h-4 w-4" /> Copy Link
                    </Button>
                  <Button variant="secondary" size="sm" disabled>
                    <BarChart2 className="mr-2 h-4 w-4" /> Results
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

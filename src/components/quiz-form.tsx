"use client";

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ListChecks, SlidersHorizontal } from 'lucide-react';
import { useQuiz } from '@/hooks/use-quiz';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { MultipleChoiceQuestion } from '@/components/multiple-choice-question';
import { SlidingBarQuestion } from '@/components/sliding-bar-question';
import { Skeleton } from './ui/skeleton';
import { type Question } from '@/lib/types';

export function QuizForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const { answers, setAnswer, isLoaded: answersLoaded } = useQuiz();
  const [isQuizLoaded, setIsQuizLoaded] = useState(false);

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
        console.error("Failed to parse quiz data:", error);
        router.push('/');
      }
    } else {
        router.push('/');
    }
  }, [searchParams, router]);

  useEffect(() => {
    if (answersLoaded && questions.length > 0) {
      setIsQuizLoaded(true);
    }
  }, [answersLoaded, questions]);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      const data = searchParams.get('data');
      router.push(`/results?data=${data}`);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (!isQuizLoaded) {
    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <Skeleton className="h-4 w-1/4" />
          <Skeleton className="mt-2 h-4 w-full" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-40 w-full" />
        </CardContent>
        <CardFooter className="flex justify-between">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </CardFooter>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const Icon =
    currentQuestion.type === 'multiple-choice'
      ? ListChecks
      : SlidersHorizontal;

  return (
    <Card className="w-full max-w-2xl overflow-hidden shadow-2xl">
      <CardHeader>
        <div className="mb-4">
          <p className="mb-2 text-sm font-medium text-primary">
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
          <Progress value={progress} className="h-2" />
        </div>
        <div className="flex items-start gap-3">
          <Icon className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <h2 className="text-2xl font-semibold">{currentQuestion.text}</h2>
        </div>
      </CardHeader>
      <CardContent className="min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {currentQuestion.type === 'multiple-choice' ? (
              <MultipleChoiceQuestion
                question={currentQuestion}
                value={answers[currentQuestion.id]}
                onAnswerChange={(value) =>
                  setAnswer(currentQuestion.id, value)
                }
              />
            ) : (
              <SlidingBarQuestion
                question={currentQuestion}
                value={answers[currentQuestion.id]}
                onAnswerChange={(value) =>
                  setAnswer(currentQuestion.id, value)
                }
              />
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>
      <CardFooter className="flex justify-between border-t px-6 py-4">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Prev
        </Button>
        <Button
          onClick={handleNext}
          disabled={answers[currentQuestion.id] === undefined}
        >
          {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

"use client"

import React, { useMemo, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { ScoreCircle } from "@/components/ScoreCircle"
import { Card } from "@/components/ui/card"
import { CheckCircle2, Home, RotateCcw } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import type { QuizItem } from "@/lib/ai"

interface ResultData {
  score: number
  total: number
  questions: QuizItem[]
  answers: (string | undefined)[]
}

const FALLBACK: ResultData = {
  score: 8,
  total: 10,
  questions: [
    {
      question: "What is the capital of France?",
      options: ["A. London", "B. Paris", "C. Berlin", "D. Madrid"],
      correctIndex: 1,
      explanation: "Paris has been the capital of France.",
    },
    {
      question: "Which planet is the Red Planet?",
      options: ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
      correctIndex: 2,
      explanation: "Mars appears red due to iron oxide.",
    },
  ],
  answers: ["B. Paris", "C. Mars"],
}

function ResultsContent() {
  const searchParams = useSearchParams()

  const { score, total, questions, answers }: ResultData = useMemo(() => {
    const raw = searchParams.get("data")
    if (!raw) return FALLBACK
    try {
      return JSON.parse(decodeURIComponent(raw)) as ResultData
    } catch {
      return FALLBACK
    }
  }, [searchParams])

  const message =
    score / total >= 0.8
      ? "🎉 Excellent! You've mastered this topic."
      : score / total >= 0.5
        ? "👍 Good job! Keep reviewing for perfection."
        : "😅 Keep practicing — you'll get it next time!"

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col items-center max-w-3xl mx-auto gap-10 md:gap-12">
      {/* Home button */}
      <div className="w-full flex justify-start">
        <Link href="/">
          <Button variant="outline" className="h-11 border-2 rounded-xl gap-2 font-bold hover:bg-muted">
            <Home className="w-4 h-4" />
            Home
          </Button>
        </Link>
      </div>

      {/* Score circle */}
      <div className="flex flex-col items-center gap-3 animate-in zoom-in duration-700">
        <ScoreCircle score={score} total={total} />
        <p className="text-muted-foreground font-medium text-center">{message}</p>
      </div>

      {/* Review list */}
      <div className="w-full space-y-4">
        <h3 className="text-xl font-bold px-1 flex items-center gap-2">
          Review
          <span className="text-sm font-normal opacity-40">Detailed breakdown</span>
        </h3>

        {questions.map((q, i) => {
          const userAnswer = answers[i]
          const correctAnswer = q.options[q.correctIndex]
          const isCorrect = userAnswer === correctAnswer

          return (
            <Card
              key={i}
              className="p-5 md:p-6 border-2 rounded-2xl bg-card hover:bg-muted/30 transition-colors"
            >
              <div className="flex gap-3 md:gap-4">
                {/* Icon */}
                <div className="mt-1 shrink-0">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-red-400 flex items-center justify-center text-red-500 font-bold text-xs">
                      ✗
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2 min-w-0">
                  <p className="font-semibold text-base md:text-lg leading-snug">{q.question}</p>

                  {!isCorrect && userAnswer && (
                    <div className="flex flex-wrap items-center gap-2 text-sm bg-red-50 dark:bg-red-950/30 w-fit px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-800">
                      <span className="font-bold text-red-500">Your answer:</span>
                      <span className="font-medium text-muted-foreground">{userAnswer}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 text-sm bg-muted/50 w-fit px-3 py-1.5 rounded-lg border border-border/50">
                    <span className="font-bold text-primary">Correct:</span>
                    <span className="font-medium text-muted-foreground">{correctAnswer}</span>
                  </div>

                  {q.explanation && (
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      {q.explanation}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Retry button */}
      <div className="w-full pt-4 pb-8">
        <Link href="/quiz">
          <Button className="w-full h-16 rounded-3xl text-xl font-bold shadow-2xl gap-3 group">
            <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            Retry Quiz
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col items-center max-w-3xl mx-auto gap-12">
          <Skeleton className="h-11 w-24 rounded-xl self-start" />
          <Skeleton className="w-48 h-48 rounded-full" />
          <div className="w-full space-y-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  )
}

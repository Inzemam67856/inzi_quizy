"use client"

import React, { useState, useMemo, Suspense } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { QuizQuestion } from "@/components/QuizQuestion"
import { ArrowLeft, ArrowRight, RefreshCcw } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import type { QuizItem } from "@/lib/ai"

const FALLBACK: QuizItem[] = [
  {
    question: "What is the capital of France?",
    options: ["A. London", "B. Paris", "C. Berlin", "D. Madrid"],
    correctIndex: 1,
    explanation: "Paris has been the capital of France since the 10th century.",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
    correctIndex: 2,
    explanation: "Mars appears red due to iron oxide on its surface.",
  },
]

function QuizContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const questions: QuizItem[] = useMemo(() => {
    const raw = searchParams.get("data")
    if (!raw) return FALLBACK
    try {
      return JSON.parse(decodeURIComponent(raw)) as QuizItem[]
    } catch {
      return FALLBACK
    }
  }, [searchParams])

  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<(string | undefined)[]>(
    Array(questions.length).fill(undefined)
  )

  const current = questions[currentStep]
  const selectedOption = answers[currentStep]
  const progress = ((currentStep + 1) / questions.length) * 100

  const handleSelect = (opt: string) => {
    const updated = [...answers]
    updated[currentStep] = opt
    setAnswers(updated)
  }

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      const score = answers.filter(
        (ans, i) => ans === questions[i].options[questions[i].correctIndex]
      ).length
      const resultData = encodeURIComponent(
        JSON.stringify({ score, total: questions.length, questions, answers })
      )
      router.push(`/results?data=${resultData}`)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1)
  }

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs md:text-sm font-bold opacity-50">
              QUESTION {currentStep + 1} OF {questions.length}
            </span>
            <span className="text-xs md:text-sm font-bold">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-3 rounded-full border" />
        </div>
        <Link href="/flashcard">
          <Button variant="outline" className="h-11 border-2 rounded-xl gap-2 font-bold hover:bg-muted text-sm">
            <RefreshCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Switch Flash</span>
          </Button>
        </Link>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col justify-center animate-in fade-in zoom-in duration-500">
        <QuizQuestion
          question={current.question}
          options={current.options}
          selectedOption={selectedOption}
          onSelect={handleSelect}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center p-2 md:p-4 gap-4">
        <Button
          variant="outline"
          size="lg"
          className="h-14 px-6 md:px-8 rounded-2xl border-2 gap-2 font-bold"
          onClick={handlePrev}
          disabled={currentStep === 0}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <Button
          size="lg"
          className="h-14 px-6 md:px-8 rounded-2xl gap-2 font-bold shadow-xl"
          onClick={handleNext}
        >
          {currentStep === questions.length - 1 ? "Finish" : "Next"}
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
          <Skeleton className="h-8 w-full rounded-full" />
          <Skeleton className="h-[200px] w-full rounded-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}
          </div>
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  )
}

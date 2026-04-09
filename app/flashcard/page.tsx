"use client"

import React, { useState, useMemo, Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Flashcard } from "@/components/Flashcard"
import { ArrowLeft, ArrowRight, RefreshCcw } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { cn } from "@/lib/utils"
import type { FlashcardItem } from "@/lib/ai"

const FALLBACK: FlashcardItem[] = [
  { front: "What is the capital of France?", back: "Paris" },
  { front: "Which planet is known as the Red Planet?", back: "Mars" },
  { front: "What is the powerhouse of the cell?", back: "Mitochondria" },
  { front: "Who wrote 'Romeo and Juliet'?", back: "William Shakespeare" },
  { front: "What is the chemical symbol for Gold?", back: "Au" },
]

function FlashcardContent() {
  const searchParams = useSearchParams()

  const cards: FlashcardItem[] = useMemo(() => {
    const raw = searchParams.get("data")
    if (!raw) return FALLBACK
    try {
      return JSON.parse(decodeURIComponent(raw)) as FlashcardItem[]
    } catch {
      return FALLBACK
    }
  }, [searchParams])

  const [currentIdx, setCurrentIdx] = useState(0)

  return (
    <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-8 md:gap-12 max-w-5xl mx-auto">
      {/* Top: numbered tabs + switch */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 flex-1">
          {cards.map((_, i) => (
            <Button
              key={i}
              variant={currentIdx === i ? "default" : "outline"}
              className={cn(
                "w-9 h-9 p-0 rounded-xl font-bold border-2 text-sm",
                currentIdx === i ? "shadow-lg scale-110" : "opacity-50 hover:opacity-100"
              )}
              onClick={() => setCurrentIdx(i)}
            >
              {i + 1}
            </Button>
          ))}
        </div>
        <Link href="/quiz">
          <Button variant="outline" className="h-11 border-2 rounded-xl gap-2 font-bold hover:bg-muted text-sm shrink-0">
            <RefreshCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Switch Quiz</span>
          </Button>
        </Link>
      </div>

      {/* Central flashcard */}
      <div className="flex-1 flex items-center justify-center py-4">
        <div
          key={currentIdx}
          className="w-full max-w-sm md:max-w-md animate-in slide-in-from-right-8 fade-in duration-500"
        >
          <Flashcard front={cards[currentIdx].front} back={cards[currentIdx].back} />
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex justify-between items-center w-full gap-4">
        <Button
          variant="outline"
          size="lg"
          className="flex-1 sm:flex-none h-14 px-8 md:px-12 rounded-3xl border-2 gap-2 font-bold text-base md:text-lg"
          onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
          disabled={currentIdx === 0}
        >
          <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
          Prev
        </Button>

        <span className="text-sm font-semibold opacity-40">
          {currentIdx + 1} / {cards.length}
        </span>

        <Button
          size="lg"
          className="flex-1 sm:flex-none h-14 px-8 md:px-12 rounded-3xl gap-2 font-bold text-base md:text-lg shadow-xl"
          onClick={() => setCurrentIdx(Math.min(cards.length - 1, currentIdx + 1))}
          disabled={currentIdx === cards.length - 1}
        >
          Next
          <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
        </Button>
      </div>
    </div>
  )
}

export default function FlashcardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background p-6 md:p-12 flex flex-col gap-12 max-w-5xl mx-auto">
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="w-9 h-9 rounded-xl" />)}
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Skeleton className="w-full max-w-md aspect-[3/4] rounded-[2.5rem]" />
          </div>
        </div>
      }
    >
      <FlashcardContent />
    </Suspense>
  )
}

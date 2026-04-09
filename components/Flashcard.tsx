"use client"

import React, { useState } from "react"
import { Card } from "@/components/ui/card"

interface FlashcardProps {
  front: string
  back: string
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ perspective: "1000px" }}
      className="w-full max-w-md aspect-[3/4] cursor-pointer select-none"
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Front */}
        <Card
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center border-2 rounded-[2.5rem] shadow-xl bg-card"
        >
          <p className="text-xl font-medium leading-relaxed">{front}</p>
          <p className="mt-8 text-sm text-muted-foreground animate-pulse">Tap to flip</p>
        </Card>

        {/* Back */}
        <Card
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 flex items-center justify-center p-8 text-center border-2 rounded-[2.5rem] shadow-xl bg-muted/30"
        >
          <p className="text-xl font-semibold leading-relaxed">{back}</p>
        </Card>
      </div>
    </div>
  )
}

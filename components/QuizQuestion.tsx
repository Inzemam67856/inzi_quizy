"use client"

import React from 'react'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface QuizQuestionProps {
  question: string
  options: string[]
  onSelect: (option: string) => void
  selectedOption?: string
}

export function QuizQuestion({ question, options, onSelect, selectedOption }: QuizQuestionProps) {
  const letters = ['A', 'B', 'C', 'D']
  
  return (
    <div className="flex flex-col gap-8 w-full max-w-2xl mx-auto">
      <Card className="p-8 min-h-[200px] flex items-center justify-center text-center shadow-lg border-2 rounded-3xl bg-card">
        <h2 className="text-2xl font-semibold leading-relaxed">
          {question}
        </h2>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option, i) => (
          <Button
            key={i}
            variant={selectedOption === option ? "default" : "outline"}
            className="p-8 text-lg h-auto justify-start gap-4 border-2 rounded-2xl hover:scale-[1.02] transition-transform"
            onClick={() => onSelect(option)}
          >
            <span className="font-bold opacity-50">{letters[i]}.</span>
            <span className="font-medium">{option}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}

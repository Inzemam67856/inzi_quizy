"use client"

import React from 'react'
import { Button } from "@/components/ui/button"
import { User, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const mockHistory = [
  "French Revolution",
  "Photosynthesis Deep Dive",
  "Javascript Async/Await",
  "Geography of Mars",
]

export function Sidebar({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col h-screen border-r bg-card w-64 p-4", className)}>
      <div className="flex items-center gap-2 mb-8 px-2 font-bold text-xl">
        <div className="w-8 h-8 bg-foreground rounded flex items-center justify-center text-background">Q</div>
        <span>Quizzy AI</span>
      </div>

      <div className="flex-1 flex flex-col gap-4 overflow-hidden">
        <div className="flex items-center gap-2 text-muted-foreground px-2 text-sm font-semibold uppercase tracking-wider">
          <Clock className="w-4 h-4" />
          History
        </div>
        <div className="flex flex-col gap-1 overflow-y-auto pr-2">
          {mockHistory.map((item, i) => (
            <Button
              key={i}
              variant="ghost"
              className="justify-start font-normal text-muted-foreground truncate hover:bg-muted"
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t">
        <Button variant="ghost" className="w-full justify-start gap-3 p-2 h-14 hover:bg-muted rounded-xl">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center border-2 border-border/50">
            <User className="w-5 h-5" />
          </div>
          <span className="font-semibold">Inzemam</span>
        </Button>
      </div>
    </div>
  )
}

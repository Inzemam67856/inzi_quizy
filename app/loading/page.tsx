import React from 'react'
import { Skeleton } from "@/components/ui/skeleton"

export default function LoadingPage() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl flex flex-col gap-12 text-center items-center">
        <div className="space-y-4">
          <Skeleton className="h-16 w-64 mx-auto rounded-2xl" />
          <Skeleton className="h-6 w-48 mx-auto rounded-lg" />
        </div>
        
        <div className="w-full space-y-6">
          <Skeleton className="h-[200px] w-full rounded-[2.5rem]" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-20 w-full rounded-2xl" />
            <Skeleton className="h-20 w-full rounded-2xl" />
            <Skeleton className="h-20 w-full rounded-2xl" />
            <Skeleton className="h-20 w-full rounded-2xl" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
        </div>
        
        <p className="text-xl font-bold animate-pulse text-muted-foreground uppercase tracking-widest">Generating Magic...</p>
      </div>
    </div>
  )
}

"use client"

import React, { useState, useRef, useTransition } from "react"
import { Sidebar } from "@/components/Sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Upload, FileText, Loader2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { generateContent } from "@/app/actions"

export default function HomePage() {
  const [notes, setNotes] = useState("")
  const [quizSize] = useState(10)
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz")
  const [fileName, setFileName] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setFileError(null)
    setFileName(file.name)

    const ext = file.name.split(".").pop()?.toLowerCase()

    if (ext === "txt") {
      const text = await file.text()
      setNotes(text)
      return
    }

    if (ext === "pdf" || ext === "docx") {
      const formData = new FormData()
      formData.append("file", file)
      try {
        const res = await fetch("/api/extract", { method: "POST", body: formData })
        if (!res.ok) throw new Error("Extraction failed")
        const { text } = await res.json()
        setNotes(text)
      } catch {
        setFileError("Failed to extract text from file. Please paste your notes manually.")
        setFileName(null)
      }
      return
    }

    setFileError("Unsupported file type. Please upload a .pdf, .docx, or .txt file.")
    setFileName(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleGenerate = () => {
    const form = new FormData()
    form.append("notes", notes)
    form.append("mode", mode)
    startTransition(() => generateContent(form))
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar className="hidden md:flex" />

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">Quizzy AI</h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Learn any topic with fun
          </p>
        </div>

        <Card className="w-full max-w-3xl overflow-hidden border-2 shadow-2xl rounded-[2.5rem] bg-card">
          <div className="flex flex-col md:flex-row min-h-[400px]">
            {/* Left side: Drop zone / Text input */}
            <div className="flex-1 p-8 border-b md:border-b-0 md:border-r-2 flex flex-col gap-4">
              {/* Drop Zone */}
              <div
                className="flex-1 border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer group relative"
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                  onChange={handleFileInput}
                />

                {fileName ? (
                  <>
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                      <FileText className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg text-primary truncate max-w-full px-4">
                      {fileName}
                    </h3>
                    <p className="text-sm text-muted-foreground">Text extracted successfully</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-3 right-3 h-8 w-8 p-0 rounded-full hover:bg-destructive/10"
                      onClick={(e) => {
                        e.stopPropagation()
                        setFileName(null)
                        setNotes("")
                        if (fileInputRef.current) fileInputRef.current.value = ""
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-bold text-lg">Drop your notes here</h3>
                    <p className="text-sm text-muted-foreground">
                      or click to upload <span className="font-semibold">.pdf .docx .txt</span>
                    </p>
                  </>
                )}
              </div>

              {fileError && (
                <p className="text-sm text-destructive font-medium px-1">{fileError}</p>
              )}

              <Textarea
                placeholder="Or paste your text / notes here..."
                className="resize-none min-h-[120px] rounded-2xl border-2 focus-visible:ring-0 focus-visible:border-primary/50"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            {/* Right side: Controls */}
            <div className="w-full md:w-80 p-8 flex flex-col gap-8 justify-between bg-muted/20">
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest opacity-50 px-1">
                    Mode
                  </Label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-2xl">
                    <Button
                      variant={mode === "quiz" ? "default" : "ghost"}
                      size="sm"
                      className={cn("rounded-xl font-bold", mode === "quiz" && "shadow-lg")}
                      onClick={() => setMode("quiz")}
                      disabled={isPending}
                    >
                      Quiz
                    </Button>
                    <Button
                      variant={mode === "flashcard" ? "default" : "ghost"}
                      size="sm"
                      className={cn("rounded-xl font-bold", mode === "flashcard" && "shadow-lg")}
                      onClick={() => setMode("flashcard")}
                      disabled={isPending}
                    >
                      Flash
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest opacity-50 px-1">
                    Quiz Size
                  </Label>
                  <div className="flex justify-between gap-2">
                    {[8, 10, 12].map((size) => (
                      <Button
                        key={size}
                        variant={quizSize === size ? "default" : "outline"}
                        className={cn(
                          "flex-1 h-12 rounded-xl font-bold border-2 transition-all",
                          quizSize === size ? "shadow-lg" : "hover:border-primary/50"
                        )}
                        disabled
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                className="w-full h-16 rounded-2xl text-xl font-bold shadow-xl group"
                onClick={handleGenerate}
                disabled={isPending || notes.trim().length < 20}
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 w-6 h-6 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate
                    <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}

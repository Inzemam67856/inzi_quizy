import Groq from "groq-sdk"

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export interface QuizItem {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface FlashcardItem {
  front: string
  back: string
}

export async function generateQuizOrFlashcard(
  notes: string,
  mode: "quiz" | "flashcard",
  count: number = 10
): Promise<QuizItem[] | FlashcardItem[]> {
  const systemPrompt =
    mode === "quiz"
      ? `You are a strict JSON-only quiz generator. Your ONLY output must be a raw JSON object with a single key "items" whose value is an array of exactly ${count} multiple-choice questions.
RULES:
- Output ONLY valid JSON. No markdown, no code fences, no explanation text, no preamble.
- Each item MUST have exactly these four keys: "question" (string), "options" (array of exactly 4 strings, each prefixed with "A. " "B. " "C. " "D. "), "correctIndex" (integer 0-3), "explanation" (string).
- Questions must be high-quality, factual, and derived directly from the provided notes.
- Do NOT repeat questions.
- correctIndex must match the correct option in the options array.
REQUIRED OUTPUT FORMAT (and nothing else):
{"items":[{"question":"...","options":["A. ...","B. ...","C. ...","D. ..."],"correctIndex":0,"explanation":"..."}]}`
      : `You are a strict JSON-only flashcard generator. Your ONLY output must be a raw JSON object with a single key "items" whose value is an array of exactly ${count} flashcards.
RULES:
- Output ONLY valid JSON. No markdown, no code fences, no explanation text, no preamble.
- Each item MUST have exactly two keys: "front" (a short question or concept, string) and "back" (the concise answer or definition, string).
- Flashcards must be high-quality and derived directly from the provided notes.
- Do NOT repeat flashcards.
REQUIRED OUTPUT FORMAT (and nothing else):
{"items":[{"front":"...","back":"..."}]}`

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    temperature: 0.4,
    max_tokens: 4096,
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Generate exactly ${count} ${mode === "quiz" ? "quiz questions" : "flashcards"} based on the following notes:\n\n${notes}`,
      },
    ],
  })

  const raw = completion.choices[0]?.message?.content ?? "{}"
  const parsed = JSON.parse(raw)

  if (!Array.isArray(parsed.items)) {
    throw new Error("Invalid AI response: missing 'items' array.")
  }

  return parsed.items
}

import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const ext = file.name.split(".").pop()?.toLowerCase()
    const buffer = Buffer.from(await file.arrayBuffer())

    if (ext === "txt") {
      return NextResponse.json({ text: buffer.toString("utf-8") })
    }

    if (ext === "pdf") {
      // Dynamically import pdf2json to avoid edge runtime issues
      const PDFParser = (await import("pdf2json")).default
      const text = await new Promise<string>((resolve, reject) => {
        const parser = new PDFParser(null, true)
        parser.on("pdfParser_dataReady", () => {
          resolve((parser as unknown as { getRawTextContent: () => string }).getRawTextContent())
        })
        parser.on("pdfParser_dataError", (err: unknown) => {
          reject(err)
        })
        parser.parseBuffer(buffer)
      })
      return NextResponse.json({ text: text.slice(0, 15000) })
    }

    if (ext === "docx") {
      const mammoth = await import("mammoth")
      const result = await mammoth.extractRawText({ buffer })
      return NextResponse.json({ text: result.value.slice(0, 15000) })
    }

    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 })
  } catch (err) {
    console.error("[/api/extract]", err)
    return NextResponse.json({ error: "Failed to extract text" }, { status: 500 })
  }
}

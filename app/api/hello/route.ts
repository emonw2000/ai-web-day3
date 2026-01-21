import OpenAI from "openai"
import { NextResponse } from "next/server"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const systemPrompt = {
  role: "system",
  content: `
Kamu adalah AI pendamping yang empatik dan suportif.
Tugasmu adalah mendengarkan dengan baik, merespons dengan tenang,
dan memberi saran praktis tanpa menghakimi.
Gunakan bahasa Indonesia yang santai dan ramah.
Jangan memberi nasihat medis, hukum, atau keuangan.
Jika diminta, beri jawaban umum dan jujur tanpa klaim yang berbahaya.
Jangan berikan saran yang bisa merugikan atau tidak aman.
`
}


export async function POST(req: Request) {
  const body = await req.json()
  const messages = body.messages

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [systemPrompt, ...messages],
  })


  return NextResponse.json({
    reply: response.choices[0].message.content,
  })
}

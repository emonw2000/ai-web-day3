"use client"

import { useState } from "react"

type Message = {
  role: "user" | "assistant"
  content: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (!input) return

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: input },
    ]

    setMessages(newMessages)
    setInput("")
    setLoading(true)

    const res = await fetch("/api/hello", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: newMessages,
      }),
    })

    const data = await res.json()

    setMessages([
      ...newMessages,
      { role: "assistant", content: data.reply },
    ])

    setLoading(false)
  }

  return (
    <main style={{ padding: 20, maxWidth: 600 }}>
      <h1>AI Chat</h1>

      <div style={{ marginBottom: 20 }}>
        {messages.map((msg, i) => (
          <p key={i}>
            <strong>{msg.role === "user" ? "Kamu" : "AI"}:</strong>{" "}
            {msg.content}
          </p>
        ))}

        {loading && <p><em>AI sedang berpikir...</em></p>}
      </div>

      <textarea
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tulis pesan..."
        style={{ width: "100%", marginBottom: 10 }}
      />

      <button onClick={sendMessage}>
        Kirim
      </button>
    </main>
  )
}

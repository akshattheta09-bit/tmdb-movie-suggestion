import { useState, useRef, useEffect } from "react"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { MessageSquare, X, Send, Loader2 } from "lucide-react"

interface Message {
  role: "user" | "model"
  content: string
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY
      if (!apiKey) {
        throw new Error("API key not found")
      }

      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

      const chat = model.startChat({
        history: messages.map((m) => ({
          role: m.role,
          parts: [{ text: m.content }],
        })),
      })

      const result = await chat.sendMessage(userMessage)
      const response = await result.response
      const text = response.text()

      setMessages((prev) => [...prev, { role: "model", content: text }])
    } catch (error) {
      console.error("Error calling Gemini API:", error)
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "Sorry, I encountered an error. Please make sure the API key is configured correctly.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm font-semibold text-primary transition hover:border-accent hover:text-accent ${isOpen ? "border-accent text-accent bg-accent/10" : ""
          }`}
        aria-label="Toggle chatbot"
      >
        <MessageSquare className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-300 md:bottom-auto md:right-8 md:top-24">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/50 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                <MessageSquare className="h-4 w-4 text-accent" />
              </div>
              <h3 className="font-semibold text-primary">AI Assistant</h3>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-secondary transition hover:bg-background hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border hover:scrollbar-thumb-text-secondary">
            {messages.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center text-secondary">
                <MessageSquare className="mb-4 h-12 w-12 opacity-20" />
                <p className="max-w-[80%] text-sm">
                  Hi! I'm your movie assistant. Ask me anything about movies, actors, or recommendations!
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user"
                    ? "bg-accent text-background font-medium rounded-br-none"
                    : "bg-background text-primary rounded-bl-none border border-border"
                    }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-none border border-border bg-background px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  <span className="text-xs text-secondary">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-border bg-background/50 p-4 backdrop-blur-md">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about movies..."
                className="w-full rounded-xl border border-border bg-background pr-12 pl-4 py-3 text-sm text-primary placeholder-text-secondary outline-none transition focus:border-accent/50 focus:bg-background/80"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-secondary transition hover:bg-accent hover:text-background disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

export default Chatbot

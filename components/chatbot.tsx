"use client"

import { useState, useRef, useEffect } from "react"
import { X, Send, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.3s]"></span>
      <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:-0.15s]"></span>
      <span className="h-2 w-2 rounded-full bg-muted-foreground/60 animate-bounce"></span>
    </div>
  )
}

// Helper to extract text from UIMessage parts
function getMessageText(message: { parts?: Array<{ type: string; text?: string }> }): string {
  if (!message.parts || !Array.isArray(message.parts)) return ""
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text" && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const isUserScrollingRef = useRef(false)

  // Listen for mobile menu toggle to hide chatbot button on mobile
  useEffect(() => {
    const handleMenuToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ isOpen: boolean }>
      setMenuOpen(customEvent.detail.isOpen)
    }
    window.addEventListener("mobile-menu-toggle", handleMenuToggle)
    return () => window.removeEventListener("mobile-menu-toggle", handleMenuToggle)
  }, [])

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  // Scroll to bottom only if user is not manually scrolling
  const scrollToBottom = () => {
    if (messagesContainerRef.current && !isUserScrollingRef.current) {
      const container = messagesContainerRef.current
      container.scrollTop = container.scrollHeight
    }
  }

  // Check if user is near bottom (within 100px)
  const isNearBottom = () => {
    if (!messagesContainerRef.current) return true
    const container = messagesContainerRef.current
    const threshold = 100
    return container.scrollHeight - container.scrollTop - container.clientHeight < threshold
  }

  // Handle user scroll - detect if they're manually scrolling up
  const handleScroll = () => {
    isUserScrollingRef.current = !isNearBottom()
  }

  useEffect(() => {
    // Auto-scroll when new messages arrive or during streaming
    if (isNearBottom()) {
      scrollToBottom()
    }
  }, [messages, isLoading])

  const handleSendMessage = (text: string) => {
    if (!text.trim() || isLoading) return
    sendMessage({ text: text.trim() })
    setInput("")
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-20 z-50 flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg transition-all duration-300 hover:bg-primary/90 hover:scale-105 ${
          isOpen ? "rotate-0" : ""
        } ${menuOpen ? "max-lg:!opacity-0 max-lg:!pointer-events-none max-lg:!scale-95" : ""}`}
        aria-label={isOpen ? "Zamknij czat" : "Otwórz czat"}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Image
            src="/images/chatbot-icon.png"
            alt="Chatbot"
            width={44}
            height={44}
            className="h-11 w-11 object-contain invert"
          />
        )}
      </button>

      {/* Chat Window - Enlarged */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[420px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-card shadow-2xl transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        } ${menuOpen ? "max-lg:!opacity-0 max-lg:!pointer-events-none max-lg:!scale-95" : ""}`}
      >
        <div className="bg-primary p-4 text-primary-foreground">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/20 p-1">
              <Image
                src="/images/chatbot-icon.png"
                alt="Asystent"
                width={32}
                height={32}
                className="h-8 w-8 object-contain invert"
              />
            </div>
            <div>
              <h3 className="font-semibold">Asystent Zlotej Raczki</h3>
              <p className="text-xs opacity-80">Zasilany przez ChatGPT</p>
            </div>
          </div>
        </div>

        {/* Messages - Enlarged height */}
        <div 
          ref={messagesContainerRef}
          onScroll={handleScroll}
          className="h-[450px] overflow-y-auto bg-muted/30 p-4 scrollbar-thin"
        >
          <div className="space-y-4">
            {/* Initial greeting message */}
            <div className="flex items-start gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary p-1">
                <Image
                  src="/images/chatbot-icon.png"
                  alt="Asystent"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </div>
              <div className="max-w-[80%] rounded-2xl px-4 py-2 text-sm bg-card text-card-foreground shadow-sm">
                <p className="whitespace-pre-line">
                  Dzien dobry! Jestem wirtualnym asystentem Zlotej Raczki zasilanym przez AI. W czym moge Panstwu pomoc?
                </p>
              </div>
            </div>

            {/* AI Chat messages */}
            {messages.map((message) => {
              const isBot = message.role === "assistant"
              const text = getMessageText(message)
              
              if (!text) return null

              return (
                <div key={message.id} className={`flex items-start gap-2 ${isBot ? "" : "flex-row-reverse"}`}>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isBot ? "bg-primary p-1" : "bg-muted"
                    }`}
                  >
                    {isBot ? (
                      <Image
                        src="/images/chatbot-icon.png"
                        alt="Asystent"
                        width={24}
                        height={24}
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                      isBot ? "bg-card text-card-foreground shadow-sm" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="whitespace-pre-line">{text}</p>
                  </div>
                </div>
              )
            })}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary p-1">
                  <Image
                    src="/images/chatbot-icon.png"
                    alt="Asystent"
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <div className="rounded-2xl bg-card shadow-sm">
                  <TypingIndicator />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-border bg-card p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSendMessage(input)
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Napisz wiadomosc..."
              className="flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="h-10 w-10 shrink-0 rounded-full"
              disabled={!input.trim() || isLoading}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  )
}

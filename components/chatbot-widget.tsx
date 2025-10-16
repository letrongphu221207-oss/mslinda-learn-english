"use client"

import { useState } from "react"
import { MessageCircle, X, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  return (
    <>
      {/* Chatbot Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg z-50"
          aria-label="Mở chat với Ms Linda"
        >
          <MessageCircle size={28} />
        </Button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-6 bg-card border border-border rounded-2xl shadow-2xl z-50 transition-all ${
            isMinimized ? "w-80 h-16" : "w-96 h-[600px]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-primary text-primary-foreground rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-bold">ML</span>
              </div>
              <div>
                <p className="font-semibold">Ms Linda</p>
                <p className="text-xs text-primary-foreground/80">Trợ lý AI</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-8 h-8 flex items-center justify-center hover:bg-primary-foreground/10 rounded-lg transition-colors"
                aria-label="Thu nhỏ"
              >
                <Minus size={20} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-primary-foreground/10 rounded-lg transition-colors"
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Chatbot Content */}
          {!isMinimized && (
            <div className="h-[calc(100%-64px)]">
              <iframe
                src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/16/06/20251016060113-O905DZ42.json"
                className="w-full h-full rounded-b-2xl"
                title="Ms Linda Chatbot"
                allow="microphone"
              />
            </div>
          )}
        </div>
      )}
    </>
  )
}

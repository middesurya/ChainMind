"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Brain, Sparkles } from "lucide-react";
import { Header } from "@/components/layouts/header";
import {
  ChatInput,
  ChatMessage,
  ChatSidebar,
} from "@/components/features/chat";
import { useChat } from "@/hooks/use-chat";
import { EXAMPLE_QUESTIONS } from "@/lib/constants";

function ChatPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialQueryBeenSent = useRef(false);

  const {
    conversations,
    activeConversation,
    messages,
    isLoading,
    isStreaming,
    sendMessage,
    stopStreaming,
    startNewChat,
    setActiveConversation,
    deleteConversation,
  } = useChat();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle initial query from URL
  useEffect(() => {
    if (initialQuery && !hasInitialQueryBeenSent.current) {
      hasInitialQueryBeenSent.current = true;
      sendMessage(initialQuery);
    }
  }, [initialQuery, sendMessage]);

  return (
    <div className="flex h-screen flex-col bg-white dark:bg-gray-950">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <ChatSidebar
          conversations={conversations}
          activeConversationId={activeConversation?.id ?? null}
          onSelectConversation={setActiveConversation}
          onNewChat={startNewChat}
          onDeleteConversation={deleteConversation}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Chat Area */}
        <main className="flex flex-1 flex-col">
          {/* Mobile menu button */}
          <div className="flex items-center gap-4 border-b border-gray-200 px-4 py-3 lg:hidden dark:border-gray-800">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-medium">
              {activeConversation?.title || "New Chat"}
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto">
            {messages.length === 0 ? (
              <EmptyState onSelectQuestion={sendMessage} />
            ) : (
              <div className="mx-auto max-w-3xl">
                <AnimatePresence mode="popLayout">
                  {messages.map((message) => (
                    <ChatMessage key={message.id} message={message} />
                  ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
            <div className="mx-auto max-w-3xl">
              <ChatInput
                onSubmit={sendMessage}
                onStop={stopStreaming}
                isLoading={isLoading}
                isStreaming={isStreaming}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function EmptyState({
  onSelectQuestion,
}: {
  onSelectQuestion: (question: string) => void;
}) {
  return (
    <div className="flex h-full flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
          <Brain className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome to ChainMind
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Ask me anything about DeFi protocols, whale movements, or market
          analysis.
        </p>

        <div className="mt-8">
          <p className="mb-4 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
            <Sparkles className="h-4 w-4" />
            Try one of these questions
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {EXAMPLE_QUESTIONS.map((question, index) => (
              <motion.button
                key={question}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onSelectQuestion(question)}
                className="group rounded-xl border border-gray-200 bg-white p-4 text-left text-sm transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-600"
              >
                <span className="text-gray-700 group-hover:text-gray-900 dark:text-gray-300 dark:group-hover:text-gray-100">
                  &ldquo;{question}&rdquo;
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      }
    >
      <ChatPageContent />
    </Suspense>
  );
}

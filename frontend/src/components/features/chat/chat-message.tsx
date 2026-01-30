"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Brain, User, Copy, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Message } from "@/types";

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = memo(function ChatMessage({
  message,
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group flex gap-4 px-4 py-6",
        isUser ? "bg-transparent" : "bg-gray-50 dark:bg-gray-900/50"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          isUser
            ? "bg-blue-600"
            : "bg-gradient-to-br from-blue-500 to-indigo-600"
        )}
      >
        {isUser ? (
          <User className="h-4 w-4 text-white" />
        ) : (
          <Brain className="h-4 w-4 text-white" />
        )}
      </div>

      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {isUser ? "You" : "ChainMind"}
          </span>
          {message.isStreaming && (
            <span className="flex items-center gap-1 text-xs text-blue-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
              Thinking...
            </span>
          )}
        </div>

        <div className="prose prose-gray dark:prose-invert max-w-none">
          {message.content ? (
            <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
              {message.content}
              {message.isStreaming && (
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-blue-500" />
              )}
            </div>
          ) : message.isStreaming ? (
            <div className="typing-indicator flex gap-1">
              <span className="h-2 w-2 rounded-full bg-gray-400" />
              <span className="h-2 w-2 rounded-full bg-gray-400" />
              <span className="h-2 w-2 rounded-full bg-gray-400" />
            </div>
          ) : null}
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              Sources:
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {message.sources.map((source, index) => (
                <a
                  key={index}
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-gray-100 px-2 py-1 text-xs text-blue-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700"
                >
                  {new URL(source).hostname}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isUser && !message.isStreaming && message.content && (
        <button
          onClick={handleCopy}
          className="opacity-0 transition-opacity group-hover:opacity-100"
          title="Copy to clipboard"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
          )}
        </button>
      )}
    </motion.div>
  );
});

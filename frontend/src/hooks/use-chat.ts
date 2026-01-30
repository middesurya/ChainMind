"use client";

import { useCallback, useRef } from "react";
import { useChatStore } from "@/stores/chat-store";
import type { Message } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function useChat() {
  const {
    conversations,
    activeConversationId,
    isLoading,
    isStreaming,
    createConversation,
    setActiveConversation,
    addMessage,
    updateMessage,
    deleteConversation,
    setLoading,
    setStreaming,
    getActiveConversation,
  } = useChatStore();

  const abortControllerRef = useRef<AbortController | null>(null);

  const activeConversation = getActiveConversation();
  const messages = activeConversation?.messages ?? [];

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading) return;

      // Create conversation if none exists
      let conversationId = activeConversationId;
      if (!conversationId) {
        conversationId = createConversation();
      }

      // Add user message
      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };
      addMessage(conversationId, userMessage);

      // Create assistant message placeholder
      const assistantMessageId = crypto.randomUUID();
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
        isStreaming: true,
      };
      addMessage(conversationId, assistantMessage);

      setLoading(true);
      setStreaming(true);

      // Abort any existing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch(`${API_URL}/api/v1/chat/stream`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: content.trim(),
            history: messages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error("No response body");
        }

        const decoder = new TextDecoder();
        let accumulatedContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  accumulatedContent += parsed.content;
                  updateMessage(
                    conversationId,
                    assistantMessageId,
                    accumulatedContent
                  );
                }
              } catch {
                // Ignore JSON parse errors for incomplete chunks
              }
            }
          }
        }

        // Mark streaming as complete
        updateMessage(conversationId, assistantMessageId, accumulatedContent);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Chat error:", error);
        updateMessage(
          conversationId,
          assistantMessageId,
          "Sorry, I encountered an error. Please try again."
        );
      } finally {
        setLoading(false);
        setStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [
      activeConversationId,
      messages,
      isLoading,
      createConversation,
      addMessage,
      updateMessage,
      setLoading,
      setStreaming,
    ]
  );

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setStreaming(false);
      setLoading(false);
    }
  }, [setStreaming, setLoading]);

  const startNewChat = useCallback(() => {
    createConversation();
  }, [createConversation]);

  return {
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
  };
}

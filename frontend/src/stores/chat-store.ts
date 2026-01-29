import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Message, Conversation } from "@/types";

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | null;
  isLoading: boolean;
  isStreaming: boolean;

  // Actions
  createConversation: () => string;
  setActiveConversation: (id: string | null) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateMessage: (
    conversationId: string,
    messageId: string,
    content: string
  ) => void;
  deleteConversation: (id: string) => void;
  clearConversations: () => void;
  setLoading: (loading: boolean) => void;
  setStreaming: (streaming: boolean) => void;

  // Selectors
  getActiveConversation: () => Conversation | undefined;
  getConversationMessages: (id: string) => Message[];
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversationId: null,
      isLoading: false,
      isStreaming: false,

      createConversation: () => {
        const id = crypto.randomUUID();
        const newConversation: Conversation = {
          id,
          title: "New Chat",
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set((state) => ({
          conversations: [newConversation, ...state.conversations],
          activeConversationId: id,
        }));

        return id;
      },

      setActiveConversation: (id) => {
        set({ activeConversationId: id });
      },

      addMessage: (conversationId, message) => {
        set((state) => ({
          conversations: state.conversations.map((conv) => {
            if (conv.id !== conversationId) return conv;

            const title =
              conv.messages.length === 0 && message.role === "user"
                ? message.content.slice(0, 50) +
                  (message.content.length > 50 ? "..." : "")
                : conv.title;

            return {
              ...conv,
              title,
              messages: [...conv.messages, message],
              updatedAt: new Date(),
            };
          }),
        }));
      },

      updateMessage: (conversationId, messageId, content) => {
        set((state) => ({
          conversations: state.conversations.map((conv) => {
            if (conv.id !== conversationId) return conv;

            return {
              ...conv,
              messages: conv.messages.map((msg) =>
                msg.id === messageId ? { ...msg, content } : msg
              ),
              updatedAt: new Date(),
            };
          }),
        }));
      },

      deleteConversation: (id) => {
        set((state) => {
          const newConversations = state.conversations.filter(
            (conv) => conv.id !== id
          );
          const newActiveId =
            state.activeConversationId === id
              ? newConversations[0]?.id ?? null
              : state.activeConversationId;

          return {
            conversations: newConversations,
            activeConversationId: newActiveId,
          };
        });
      },

      clearConversations: () => {
        set({ conversations: [], activeConversationId: null });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      setStreaming: (streaming) => {
        set({ isStreaming: streaming });
      },

      getActiveConversation: () => {
        const state = get();
        return state.conversations.find(
          (conv) => conv.id === state.activeConversationId
        );
      },

      getConversationMessages: (id) => {
        const conversation = get().conversations.find((conv) => conv.id === id);
        return conversation?.messages ?? [];
      },
    }),
    {
      name: "chainmind-chat-storage",
      partialize: (state) => ({
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
      }),
    }
  )
);

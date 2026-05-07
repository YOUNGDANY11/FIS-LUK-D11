import { create } from 'zustand';
import { ChatMessage, User, UserProgress } from '@/types';

interface AppStore {
  // User state
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Chat state
  messages: ChatMessage[];
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
  setMessages: (messages: ChatMessage[]) => void;

  // Progress state
  userProgress: UserProgress[];
  setUserProgress: (progress: UserProgress[]) => void;
  updateProgress: (progress: UserProgress) => void;

  // UI state
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentTopic: string | null;
  setCurrentTopic: (topic: string | null) => void;

  // AI state
  isAIThinking: boolean;
  setAIThinking: (thinking: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  // User state
  user: null,
  setUser: (user) => set({ user }),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  // Chat state
  messages: [],
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
  clearMessages: () => set({ messages: [] }),
  setMessages: (messages) => set({ messages }),

  // Progress state
  userProgress: [],
  setUserProgress: (progress) => set({ userProgress: progress }),
  updateProgress: (progress) =>
    set((state) => ({
      userProgress: state.userProgress.map((p) =>
        p.id === progress.id ? progress : p
      ),
    })),

  // UI state
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  currentTopic: null,
  setCurrentTopic: (topic) => set({ currentTopic: topic }),

  // AI state
  isAIThinking: false,
  setAIThinking: (thinking) => set({ isAIThinking: thinking }),
}));

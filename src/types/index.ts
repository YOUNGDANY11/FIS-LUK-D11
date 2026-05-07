export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  topic: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  xp: number;
  completed: boolean;
  last_activity: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  role: 'user' | 'assistant';
  content: string;
  topic?: string;
  created_at: string;
}

export interface Quiz {
  id: string;
  user_id: string;
  topic: string;
  questions: QuizQuestion[];
  score: number;
  completed_at: string;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'numeric';
  options?: string[];
  correct_answer: string | number;
  user_answer?: string | number;
  is_correct?: boolean;
}

export interface Achievement {
  id: string;
  user_id: string;
  name: string;
  description: string;
  icon: string;
  earned_at: string;
  created_at: string;
}

export interface StudentStats {
  total_xp: number;
  level: number;
  topics_completed: number;
  quizzes_completed: number;
  current_streak: number;
  achievements: number;
}

export interface PhysicsTopic {
  id: string;
  name: string;
  category: 'mechanics' | 'energy' | 'electricity' | 'waves';
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  concepts: string[];
}

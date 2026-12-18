// ============================================================
// ALFRED — Core Type Definitions
// ============================================================

export type MessageRole = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  created_at: string;
  conversation_id: string;
}

export interface Conversation {
  id: string;
  title: string | null;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export type TaskStatus = "pending" | "in_progress" | "completed" | "failed" | "cancelled";
export type TaskPriority = "low" | "normal" | "high" | "critical";
export type TrustLevel = "read_only" | "reversible" | "sensitive" | "forbidden";

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  trust_level: TrustLevel;
  requires_approval: boolean;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface Memory {
  id: string;
  content: string;
  embedding?: number[];
  importance: number; // 1–10
  created_at: string;
  user_id: string;
}

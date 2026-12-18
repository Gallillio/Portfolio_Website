// Wire format shared by app/api/chat/route.ts and lib/ai/chat-client.ts.
// Single source of truth so the server and the terminal UI cannot drift.

import type { ChatMessage } from "@/lib/types";

export type ChatErrorCode =
  | "BAD_REQUEST"
  | "RATE_LIMITED"
  | "UPSTREAM_RATE_LIMITED"
  | "UPSTREAM_QUOTA_EXHAUSTED"
  | "UPSTREAM_UNAVAILABLE"
  | "UPSTREAM_ERROR"
  | "TIMEOUT"
  | "BLOCKED"
  | "EMPTY"
  | "CONFIG"
  | "UNKNOWN";

/** Token counts from Claude's usage, for the server log. `input` excludes the cache reads and writes. */
export interface ChatUsage {
  input: number;
  cacheRead: number;
  cacheWrite: number;
  output: number;
}

/**
 * BLOCKED and EMPTY are deliberately NOT "something broke" errors — the model
 * answered, it just had nothing usable to say. The UI renders them as an
 * assistant message, not as a red Chatbot Error. Conflating the two is exactly
 * what made the original bug undiagnosable.
 */
export type ChatStreamFrame =
  | { type: "delta"; text: string }
  | { type: "done"; finishReason?: string; usage?: ChatUsage }
  | { type: "error"; code: ChatErrorCode; message: string; retryable: boolean };

export interface ChatRequestBody {
  message: string;
  conversationHistory?: ChatMessage[];
}

/** Body of a non-2xx response from /api/chat. */
export interface ChatErrorBody {
  code: ChatErrorCode;
  message: string;
  retryable: boolean;
  /**
   * How long until a retry can succeed, for the two rate-limit codes
   * (RATE_LIMITED, UPSTREAM_RATE_LIMITED). UPSTREAM_QUOTA_EXHAUSTED (the spend
   * limit or credit is used up) has no known end, so it carries none. Relative
   * rather than a timestamp, so a visitor's skewed clock cannot distort it.
   */
  retryAfterMs?: number;
  /** Upstream detail, included outside production only. */
  detail?: string;
}

export function isChatErrorCode(value: unknown): value is ChatErrorCode {
  return (
    typeof value === "string" &&
    [
      "BAD_REQUEST",
      "RATE_LIMITED",
      "UPSTREAM_RATE_LIMITED",
      "UPSTREAM_QUOTA_EXHAUSTED",
      "UPSTREAM_UNAVAILABLE",
      "UPSTREAM_ERROR",
      "TIMEOUT",
      "BLOCKED",
      "EMPTY",
      "CONFIG",
      "UNKNOWN",
    ].includes(value)
  );
}

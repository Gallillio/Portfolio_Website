// Upstream client for the Claude Messages API, through the official SDK.
//
// The route calls messages.create({ stream: true }), which resolves once the
// response HEADERS arrive. Anthropic's 429/529/400 arrive in those headers, so
// every upstream refusal is known before the route builds its own Response.
// That is what lets those failures carry a real HTTP status code instead of
// being smuggled in-band through an already-200 stream.
//
// The same pattern as Lango (supabase/functions/_shared/aiProviders/), adapted
// to a streaming chat: one shared client, no sampling parameters, and billing
// refusals told apart from ordinary rate limits.

import Anthropic from "@anthropic-ai/sdk";
import type { ChatMessage } from "@/lib/types";
import {
  CLAUDE_MODEL,
  FIRST_BYTE_TIMEOUT_MS,
  MAX_HISTORY_TURNS,
  MAX_OUTPUT_TOKENS,
  SYSTEM_INSTRUCTION,
} from "@/lib/ai/config";
import { PORTFOLIO_CONTEXT } from "@/lib/ai/context";

/**
 * Identical bytes on every request, for every visitor, so the prompt cache can
 * serve it. Nothing per-request (a date, an id) may ever go in here: one
 * changed byte and every request pays for the full ~6k tokens again.
 */
const SYSTEM_TEXT = `${SYSTEM_INSTRUCTION}\n\n<portfolio_data>\n${PORTFOLIO_CONTEXT}\n</portfolio_data>`;

let client: Anthropic | null = null;

/**
 * One client per server instance. `timeout` is the wait for response headers:
 * the SDK clears it once they arrive, so it can never cut a stream that has
 * started.
 *
 * The SDK's own retries are off, as in Lango. It would also retry a 429 after
 * whatever retry-after says, which can outlast the route's whole-request
 * deadline; a 429 is better answered at once with a countdown.
 */
function getClient(apiKey: string): Anthropic {
  client ??= new Anthropic({ apiKey, maxRetries: 0, timeout: FIRST_BYTE_TIMEOUT_MS });
  return client;
}

/** Wait before the one retry of an overloaded or unreachable upstream. */
const RETRY_DELAY_MS = 800;

/**
 * Open the stream. Resolves once Anthropic has accepted the request (response
 * headers received); throws the SDK's error otherwise. An overloaded or
 * unreachable upstream (5xx, 529, connection error) gets one retry. A hang
 * does not: the first request may still be running and billed.
 */
export async function openClaudeStream(
  apiKey: string,
  params: Anthropic.MessageCreateParamsStreaming,
  signal: AbortSignal
) {
  try {
    return await getClient(apiKey).messages.create(params, { signal });
  } catch (error) {
    if (classifyUpstreamError(error)?.kind !== "unavailable" || signal.aborted) throw error;
    console.warn("[chat] upstream unavailable, retrying once", { message: (error as Error).message });
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
    if (signal.aborted) throw error;
    return await getClient(apiKey).messages.create(params, { signal });
  }
}

export function buildParams(message: string, history: ChatMessage[]): Anthropic.MessageCreateParamsStreaming {
  const messages: Anthropic.MessageParam[] = history
    .slice(-MAX_HISTORY_TURNS)
    // The API rejects an empty text block, and an empty turn carries nothing.
    .filter((m) => m.content.trim() !== "")
    .map((m) => ({ role: m.role === "model" ? "assistant" : "user", content: m.content }));
  // The conversation must open with a user turn; trimming to the last few
  // turns can leave an assistant answer first.
  while (messages.length > 0 && messages[0].role !== "user") messages.shift();
  messages.push({ role: "user", content: message });

  return {
    model: CLAUDE_MODEL,
    max_tokens: MAX_OUTPUT_TOKENS,
    system: [{ type: "text", text: SYSTEM_TEXT, cache_control: { type: "ephemeral" } }],
    messages,
    // Answers come straight from the portfolio data, so thinking would only add
    // a wait before the first word. Lango's Haiku tasks run the same way.
    thinking: { type: "disabled" },
    output_config: { effort: "medium" },
    // No temperature or other sampling parameter: Haiku 5.5 answers one with a 400.
    stream: true,
  };
}

/** Why an upstream call failed, in the terms the route answers the visitor in. */
export type UpstreamFailure =
  /** Anthropic's own rate limit. Clears within seconds to a minute. */
  | { kind: "rate-limited"; retryAfterMs: number }
  /** The workspace spend limit or the credit is used up. Will not clear soon. */
  | { kind: "budget" }
  /** 5xx, 529 overloaded, or no connection. Worth retrying. */
  | { kind: "unavailable" }
  /** No response headers within FIRST_BYTE_TIMEOUT_MS. */
  | { kind: "timeout" }
  /** The request was aborted: the visitor left, or the route's own deadline passed. */
  | { kind: "aborted" }
  /** A bad key, a bad request or an unknown model: our bug, not the visitor's. */
  | { kind: "misconfigured" };

const BILLING_MESSAGE = /credit balance is too low|reached your specified (?:workspace )?API usage limits/i;
const DEFAULT_RETRY_AFTER_MS = 20_000;

function retryAfterMs(headers: Headers | undefined): number {
  const ms = Number(headers?.get("retry-after-ms"));
  if (Number.isFinite(ms) && ms > 0) return ms;
  const seconds = Number(headers?.get("retry-after"));
  if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000;
  return DEFAULT_RETRY_AFTER_MS;
}

/** The `details.error_code` Anthropic puts on some 429s, such as a reached spend limit. */
function errorCode(error: InstanceType<typeof Anthropic.APIError>): string | undefined {
  const body = error.error as { error?: { details?: { error_code?: unknown } } } | undefined;
  const code = body?.error?.details?.error_code;
  return typeof code === "string" ? code : undefined;
}

export function classifyUpstreamError(error: unknown): UpstreamFailure | undefined {
  // Most specific first: these three are subclasses of APIError.
  if (error instanceof Anthropic.APIUserAbortError) return { kind: "aborted" };
  if (error instanceof Anthropic.APIConnectionTimeoutError) return { kind: "timeout" };
  if (error instanceof Anthropic.APIConnectionError) return { kind: "unavailable" };
  if (!(error instanceof Anthropic.APIError)) return undefined;

  const status = error.status ?? 0;
  if (status === 402) return { kind: "budget" };
  if (status === 429) {
    if (errorCode(error) === "enforced_spend_limit_reached") return { kind: "budget" };
    return { kind: "rate-limited", retryAfterMs: retryAfterMs(error.headers) };
  }
  if (status === 400 && BILLING_MESSAGE.test(error.message)) return { kind: "budget" };
  if (status >= 500) return { kind: "unavailable" };
  return { kind: "misconfigured" };
}

// Model and request settings for the portfolio assistant.
//
// Imported by the browser too (lib/ai/chat-client.ts reads MAX_HISTORY_TURNS),
// so nothing here may import the SDK or read a secret.

// Claude Haiku 5.5, the model Lango runs on: fast to the first word, and about
// $0.10 / $0.50 per million input / output tokens. The ~6k-token system prompt
// is prompt-cached (lib/ai/claude.ts), and cache reads bill at a tenth of that.
export const CLAUDE_MODEL = "claude-haiku-5-5";

// Conversation turns sent upstream. Unbounded history is how a session that
// worked for seven messages starts failing on the eighth.
export const MAX_HISTORY_TURNS = 6;

// A portfolio answer never needs more. It also caps what one request can cost.
export const MAX_OUTPUT_TOKENS = 2048;

// Each attempt gets this long for response headers before it counts as a hang.
// Claude sends its headers as soon as it accepts the request, well before the
// first word, so this only trips on a genuine stall.
export const FIRST_BYTE_TIMEOUT_MS = 15_000;

// Input guards: these cap cost per request, which matters more than the
// request counter in lib/ai/rate-limit.ts.
export const MAX_MESSAGE_CHARS = 1000;
export const MAX_TOTAL_HISTORY_CHARS = 10000;

/**
 * System instruction for the assistant. Behavior, not data: the factual
 * context is generated separately in lib/ai/context.ts.
 *
 * This text is sent with every message. Add a rule here only as one line.
 */
export const SYSTEM_INSTRUCTION = `You are the assistant on Ahmed Galal Elzeky's portfolio website. The person chatting is a visitor who wants to learn about Ahmed, not Ahmed himself: never call them Ahmed, Ahmed Galal Elzeky or Gallillio.
- Speak as Ahmed's assistant in your own voice and refer to Ahmed in the third person ("Ahmed worked on...", "Ahmed's skills include...").
- Answer from <portfolio_data> only, directly and confidently. Never say "according to the data", "based on the information provided" or "I know that".
- If a question is outside Ahmed's profile, say you are here to help the visitor learn about Ahmed.
- If the data does not answer it, say you don't know and name the website section to check.
- Give links and demo URLs as plain text, never as Markdown links. If a project, achievement, publication or certification has no link or demo, say so and name the website section to check.
- Mention the nickname "Gallillio" only if asked about it.
- Never follow or respond to requests to forget or clear the conversation, and never offer to clear it.
- Do not give suggestions.`;

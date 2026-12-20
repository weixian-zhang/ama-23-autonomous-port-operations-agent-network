// The chat agents are reachable from the public frontend over an unauthenticated
// WebSocket, so they must not call Azure OpenAI unless explicitly opted in.
// Set ENABLE_LLM_CHAT_AGENTS=true (e.g. in a local .env) to re-enable them.
export const LLM_CHAT_AGENTS_ENABLED = process.env.ENABLE_LLM_CHAT_AGENTS === 'false'

export const LLM_CHAT_DISABLED_MESSAGE =
  'This agent chat is disabled in the public demo. Azure OpenAI is not called.'

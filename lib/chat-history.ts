import type { Message } from '../app/types.ts';

/** Where this browser keeps the current conversation. */
export const CHAT_KEY = 'mba-copilot-chat';

function isMessage(value: unknown): value is Message {
  if (!value || typeof value !== 'object') return false;
  const { role, content, sources } = value as Record<string, unknown>;
  return (
    (role === 'user' || role === 'assistant') &&
    typeof content === 'string' &&
    (sources === undefined ||
      (Array.isArray(sources) &&
        sources.every(
          (s) => s && typeof s.filename === 'string' && typeof s.score === 'number' && typeof s.text === 'string',
        )))
  );
}

/** The saved conversation, or [] when there is none or it can't be read. */
export function readStoredChat(raw: string | null): Message[] {
  try {
    const parsed: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(isMessage) : [];
  } catch {
    return [];
  }
}

export interface TurnMessage {
  role: "system" | "user" | "assistant";
  content: string;
  pinned?: boolean;
}

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export function compactThread(messages: TurnMessage[], budget = 960_000): TurnMessage[] {
  const kept: TurnMessage[] = [];
  let used = 0;
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const cost = estimateTokens(msg.content);
    if (msg.pinned || used + cost <= budget) {
      kept.unshift(msg);
      used += cost;
    }
  }
  return kept;
}

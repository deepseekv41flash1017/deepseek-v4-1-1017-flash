import { compactThread } from "./context_window.ts";
import { buildGeneratePayload } from "./ollama_bridge.ts";

const thread = compactThread([
  { role: "system", content: "DeepSeek V4.1 Flash local coding session", pinned: true },
  { role: "user", content: "Inspect diff and summarize module boundaries." },
]);

const req = buildGeneratePayload(
  { baseUrl: "http://127.0.0.1:11434", modelTag: "deepseek-v4.1-flash:1017" },
  thread[thread.length - 1].content,
);

console.log(`deepseek-v4-1-flash router ready -> ${req.url} (${req.body.model})`);

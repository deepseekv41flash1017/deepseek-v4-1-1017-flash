export interface OllamaEndpoint {
  baseUrl: string;
  modelTag: string;
}

export function buildGeneratePayload(ep: OllamaEndpoint, prompt: string, temperature = 0.2) {
  return {
    url: `${ep.baseUrl}/api/chat`,
    body: {
      model: ep.modelTag,
      stream: true,
      options: { temperature, num_ctx: 131072 },
      messages: [{ role: "user", content: prompt }],
    },
  };
}

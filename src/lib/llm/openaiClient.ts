export interface LlmMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LlmClient {
  complete(messages: LlmMessage[]): Promise<string>;
}

export class OpenAICompatibleClient implements LlmClient {
  private readonly apiKey = process.env.OPENAI_API_KEY;
  private readonly model = process.env.OPENAI_MODEL || "configure-openai-model";
  private readonly baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";

  async complete(messages: LlmMessage[]) {
    if (!this.apiKey || this.model === "configure-openai-model") {
      return "LLM adapter is not configured. Set OPENAI_API_KEY and OPENAI_MODEL to enable model-backed generation.";
    }

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI-compatible request failed: ${response.status} ${await response.text()}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    return data.choices?.[0]?.message?.content ?? "";
  }
}

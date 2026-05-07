import type { ImageGenerationAdapter, ImageGenerationRequest, ImageGenerationResult } from "@/lib/generation/types";

export class ProxyImageGenerationAdapter implements ImageGenerationAdapter {
  name = "proxy" as const;

  private get apiKey() {
    return process.env.IMAGE_PROXY_API_KEY;
  }

  private get baseUrl() {
    return process.env.IMAGE_PROXY_BASE_URL;
  }

  async generateImage(input: ImageGenerationRequest): Promise<ImageGenerationResult> {
    if (!this.apiKey || !this.baseUrl) {
      throw new Error("Proxy adapter is not configured. Set IMAGE_PROXY_API_KEY and IMAGE_PROXY_BASE_URL.");
    }

    const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/image/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": this.apiKey,
      },
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      throw new Error(`Image proxy request failed: ${response.status} ${await response.text()}`);
    }

    const raw = (await response.json()) as ImageGenerationResult;
    return {
      ...raw,
      provider: this.name,
      rawResponse: raw.rawResponse ?? raw,
    };
  }
}

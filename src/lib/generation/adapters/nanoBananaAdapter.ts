import type { ImageGenerationAdapter, ImageGenerationRequest, ImageGenerationResult } from "@/lib/generation/types";

export class NanoBananaImageAdapter implements ImageGenerationAdapter {
  name = "nano-banana" as const;

  private get apiKey() {
    return process.env.NANO_BANANA_API_KEY;
  }

  private get baseUrl() {
    return process.env.NANO_BANANA_BASE_URL;
  }

  async generateImage(input: ImageGenerationRequest): Promise<ImageGenerationResult> {
    if (!this.apiKey || !this.baseUrl) {
      throw new Error("Nano Banana adapter is not configured. Set NANO_BANANA_API_KEY and NANO_BANANA_BASE_URL.");
    }

    const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: input.model,
        prompt: input.prompt,
        negative_prompt: input.negativePrompt,
        images: input.inputImages.map((image) => ({
          role: image.type,
          url: image.url,
        })),
        count: input.count,
        params: input.params,
      }),
    });

    if (!response.ok) {
      throw new Error(`Nano Banana request failed: ${response.status} ${await response.text()}`);
    }

    const raw = (await response.json()) as {
      job_id?: string;
      images?: Array<{ url: string; width?: number; height?: number }>;
      status?: string;
    };

    return {
      jobId: raw.job_id ?? `nano-banana-${Date.now()}`,
      status: raw.status === "failed" ? "failed" : "completed",
      provider: this.name,
      images:
        raw.images?.map((image, index) => ({
          id: `${raw.job_id ?? "nano-banana"}-${index + 1}`,
          url: image.url,
          width: image.width ?? 1024,
          height: image.height ?? 1365,
          alt: `Nano Banana generated image ${index + 1}`,
        })) ?? [],
      rawResponse: raw,
    };
  }
}

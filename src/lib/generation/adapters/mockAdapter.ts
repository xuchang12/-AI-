import type { ImageGenerationAdapter, ImageGenerationRequest, ImageGenerationResult } from "@/lib/generation/types";

const mockImageUrls = [
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
];

export class MockImageGenerationAdapter implements ImageGenerationAdapter {
  name = "mock" as const;

  async generateImage(input: ImageGenerationRequest): Promise<ImageGenerationResult> {
    const count = Math.max(1, Math.min(input.count || 1, 4));
    const jobId = `mock-job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    return {
      jobId,
      status: "completed",
      provider: this.name,
      images: Array.from({ length: count }, (_, index) => ({
        id: `${jobId}-image-${index + 1}`,
        url: mockImageUrls[index % mockImageUrls.length],
        width: 900,
        height: 1200,
        alt: `Mock generated ${input.skillId} result ${index + 1}`,
      })),
      rawResponse: {
        note: "Mock adapter returned stock fashion imagery for UI workflow validation.",
        prompt: input.prompt,
      },
    };
  }
}

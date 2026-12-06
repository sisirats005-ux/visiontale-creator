import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Scene } from "./story.functions";

const InputSchema = z.object({
  title: z.string().max(300),
  logline: z.string().max(1000),
  genre: z.string().max(50),
  characters: z.string().max(3000).default(""),
  // Only the latest scenes are sent, so a story can keep growing
  recentScenes: z.array(z.object({ title: z.string(), narration: z.string() })).max(6),
});

const NextSceneSchema = z.object({
  title: z.string(),
  description: z.string(),
  imagePrompt: z.string().min(10),
  narration: z.string(),
  cameraAngle: z.string().optional(),
});

/** Writes the next scene of an existing story. */
export const continueStory = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }): Promise<{ scene: Omit<Scene, "index"> | null; error: string | null }> => {
    const apiKey = process.env.GROQ_API_KEY?.trim();
    if (!apiKey) return { scene: null, error: "Add GROQ_API_KEY to continue the story." };

    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile",
          response_format: { type: "json_object" },
          temperature: 0.8,
          max_tokens: 600,
          messages: [
            {
              role: "system",
              content:
                `Write the next scene of a happy, gentle children's story for kids aged 4-9 (simple words, nothing scary). Return JSON only: {"title","description","imagePrompt","narration","cameraAngle"}. imagePrompt is a detailed 20+ word description of a bright, colourful children's picture-book cartoon illustration that keeps characters consistent. narration is 1-2 sentences.`,
            },
            { role: "user", content: JSON.stringify(data) },
          ],
        }),
      });
      if (res.status === 429) {
        return { scene: null, error: "Rate limit reached. Wait a minute and try again." };
      }
      if (!res.ok) return { scene: null, error: `Story service error (HTTP ${res.status}).` };

      const json = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
      const parsed = NextSceneSchema.safeParse(
        JSON.parse(json.choices?.[0]?.message?.content ?? "null"),
      );
      return parsed.success
        ? { scene: parsed.data, error: null }
        : { scene: null, error: "The AI reply was incomplete. Please try again." };
    } catch (err) {
      console.error("[VisionTale] continueStory failed:", err);
      return { scene: null, error: "Could not reach the story service." };
    }
  });

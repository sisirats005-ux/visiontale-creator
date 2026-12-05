/**
 * Image-to-video clips through a public Hugging Face ZeroGPU Space (Wan 2.2).
 * Free but limited: Hugging Face gives each visitor or account a small daily GPU quota.
 * Runs in the browser, so the user's token never reaches this app's server.
 */
const SPACE = "zerogpu-aoti/wan2-2-fp8da-aoti-faster";

export async function generateVideoClip(
  imageUrl: string,
  prompt: string,
  token?: string,
): Promise<string> {
  const { Client, handle_file } = await import("@gradio/client");
  const image = await (await fetch(imageUrl)).blob();
  const client = await Client.connect(
    SPACE,
    token?.startsWith("hf_") ? { token: token as `hf_${string}` } : {},
  );
  const response = await client.predict("/generate_video", {
    input_image: handle_file(image),
    prompt: `${prompt}. Smooth cinematic camera motion.`,
    steps: 6,
    duration_seconds: 3.5,
    guidance_scale: 1,
    guidance_scale_2: 1,
    seed: 42,
    randomize_seed: true,
  });

  const output = (response.data as Array<{ url?: string; video?: { url?: string } }>)[0];
  const url = output?.video?.url ?? output?.url;
  if (!url) throw new Error("The video service returned no clip.");

  // Keep a local copy so playback and export keep working
  const clip = await fetch(url);
  if (!clip.ok) throw new Error("Could not download the clip.");
  return URL.createObjectURL(await clip.blob());
}

export function describeClipError(err: unknown): string {
  const message =
    err instanceof Error ? err.message : ((err as { message?: string })?.message ?? String(err));
  if (/quota|runs limit/i.test(message)) {
    return "Free daily video quota used up. This scene will play as an animated image.";
  }
  return `AI clip unavailable (${message.slice(0, 120)}). This scene will play as an animated image.`;
}

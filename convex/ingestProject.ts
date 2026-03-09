import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";

export const handler = httpAction(async (ctx, request) => {
  try {
    // Auth check
    const authHeader = request.headers.get("Authorization") ?? "";
    const secret = process.env.PROJECT_API_SECRET;
    if (!secret || authHeader !== `Bearer ${secret}`) {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Parse body
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const { name, description, url, launchDate } = body;

    if (
      typeof name !== "string" ||
      typeof description !== "string" ||
      typeof url !== "string" ||
      typeof launchDate !== "string"
    ) {
      return new Response(
        JSON.stringify({ error: "Missing or invalid required fields: name, description, url, launchDate" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Validate launchDate format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(launchDate)) {
      return new Response(
        JSON.stringify({ error: "launchDate must be ISO format YYYY-MM-DD" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Validate url protocol
    if (!url.startsWith("http")) {
      return new Response(
        JSON.stringify({ error: "url must begin with http" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Build image prompt
    const prompt = `Modern startup concept illustration for an AI project called '${name}': ${description}. Clean product launch thumbnail, 16:9 landscape, vibrant gradient, minimal UI style.`;

    // Call getimg.ai
    const imgRes = await fetch("https://api.getimg.ai/v1/stable-diffusion-xl/text-to-image", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GETIMG_AI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        width: 1024,
        height: 576,
        output_format: "jpeg",
      }),
    });

    if (!imgRes.ok) {
      if (imgRes.status === 429) {
        return new Response(
          JSON.stringify({ error: "getimg.ai rate limit exceeded — retry after a moment" }),
          { status: 429, headers: { "Content-Type": "application/json" } }
        );
      }
      const detail = await imgRes.text();
      return new Response(
        JSON.stringify({ error: "getimg.ai error", detail }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    // Decode image
    const imgData = await imgRes.json() as { image: string };
    const base64 = imgData.image;
    const binary = atob(base64);
    const buffer = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) buffer[i] = binary.charCodeAt(i);

    // Store image
    const thumbnailStorageId = await ctx.storage.store(
      new Blob([buffer], { type: "image/jpeg" })
    );

    // Insert record
    await ctx.runMutation(internal.projects.insert, {
      name,
      description,
      url,
      launchDate,
      thumbnailStorageId,
    });

    return new Response(JSON.stringify({ success: true }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});

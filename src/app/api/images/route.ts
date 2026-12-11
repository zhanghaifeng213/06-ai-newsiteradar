import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

interface Env {
  IMAGE_BUCKET: {
    get(key: string): Promise<{
      body: ReadableStream;
      httpMetadata?: { contentType?: string };
    } | null>;
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  if (!key) {
    return NextResponse.json({ error: "Missing key parameter" }, { status: 400 });
  }

  const sanitized = key.replace(/^\/+/, "").replace(/\.\./g, "");
  const r2Key = `images/${sanitized}`;

  try {
    const ctx = getCloudflareContext() as unknown as Env;
    const object = await ctx.IMAGE_BUCKET.get(r2Key);

    if (!object) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    const headers = new Headers({
      "Content-Type": object.httpMetadata?.contentType || "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    });

    return new NextResponse(object.body, { headers });
  } catch {
    return NextResponse.json({ error: "Failed to load image" }, { status: 500 });
  }
}

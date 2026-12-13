import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { connection } from "next/server";

export async function GET(request: Request) {
  await connection();
  if (
    process.env.NODE_ENV !== "development" ||
    !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(
      request.headers.get("host") ?? "",
    ) ||
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    request.headers.get("x-local-preview") !== "elyms"
  )
    return new Response(null, { status: 404 });
  try {
    const bytes = await readFile(
      join(process.cwd(), ".local-models", "elyms.glb"),
    );
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "model/gltf-binary",
        "Cache-Control": "private, no-store",
        "Cross-Origin-Resource-Policy": "same-origin",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}

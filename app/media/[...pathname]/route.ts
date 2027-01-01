import { get } from "@vercel/blob";
import { getBlobConfigStatus } from "@/lib/blob";

export async function GET(
  request: Request,
  context: { params: Promise<{ pathname: string[] }> }
) {
  try {
    const { pathname: segments } = await context.params;
    if (!segments || segments.length === 0) {
      return new Response("Not found", { status: 404 });
    }

    let decodedSegments: string[];
    try {
      decodedSegments = segments.map((seg) => decodeURIComponent(seg));
    } catch {
      return new Response("Invalid pathname encoding", { status: 400 });
    }
    if (
      decodedSegments.some(
        (seg) => !seg || seg === "." || seg === ".." || seg.includes("..")
      )
    ) {
      return new Response("Invalid pathname", { status: 400 });
    }

    const blobPathname = decodedSegments.join("/");
    const status = getBlobConfigStatus();
    const ifNoneMatch = request.headers.get("if-none-match") ?? undefined;

    const result = await get(blobPathname, {
      access: "private",
      storeId: status.storeId ?? undefined,
      ifNoneMatch,
    });

    if (!result) {
      return new Response("Media not found", { status: 404 });
    }

    if (result.statusCode === 304) {
      return new Response(null, {
        status: 304,
        headers: {
          ETag: result.blob.etag,
          "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        },
      });
    }

    return new Response(result.stream, {
      status: 200,
      headers: {
        "Content-Type":
          result.blob.contentType || "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox",
        ETag: result.blob.etag,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new Response("Unable to load media asset", { status: 500 });
  }
}

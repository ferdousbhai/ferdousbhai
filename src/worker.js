// Static assets are served whole, without byte ranges, and Safari plays a video
// only from a server that answers a Range request with 206 Partial Content.
// The project clips (and only they: assets.runWorkerFirst) come through here,
// get read from the assets as usual and sliced to the range asked for. Every
// other path is served by the assets alone and never reaches this script.
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Strict-Transport-Security": "max-age=31536000",
};

export default {
  async fetch(request, env) {
    const head = request.method === "HEAD";
    if (request.method !== "GET" && !head) {
      return new Response(null, { status: 405, headers: { ...SECURITY_HEADERS, Allow: "GET, HEAD" } });
    }

    // Read the file with GET even for HEAD (a HEAD response from the assets
    // carries no length to work the range out from), and strip Range so this
    // Worker slices consistently across local dev and production.
    const assetHeaders = new Headers(request.headers);
    assetHeaders.delete("Range");
    const response = await env.ASSETS.fetch(new Request(request.url, { headers: assetHeaders }));
    if (response.status !== 200) {
      if (!head) return response;
      await response.body?.cancel();
      return new Response(null, { status: response.status, headers: response.headers });
    }

    const headers = new Headers(response.headers);
    headers.set("Accept-Ranges", "bytes");
    const ifRange = request.headers.get("If-Range");
    const etag = headers.get("ETag");
    const ifRangeMismatch = Boolean(ifRange && etag && ifRange !== etag);
    const [, first = "", last = ""] = ifRangeMismatch
      ? []
      : (request.headers.get("Range")?.match(/^bytes=(\d*)-(\d*)$/) ?? []);
    if (first === "" && last === "") {
      if (head) await response.body?.cancel();
      return new Response(head ? null : response.body, { status: 200, headers });
    }

    const rawLength = !headers.has("Content-Encoding") ? headers.get("Content-Length") : null;
    const knownSize = rawLength && /^\d+$/.test(rawLength) ? Number(rawLength) : null;
    const body = knownSize === null ? await response.arrayBuffer() : null;
    const size = knownSize ?? body.byteLength;

    // "bytes=-N" is the last N bytes; "bytes=N-" runs to the end.
    const start = first === "" ? Math.max(0, size - Number(last)) : Number(first);
    const end = first === "" || last === "" ? size - 1 : Math.min(Number(last), size - 1);
    if (start > end) {
      if (body === null) await response.body?.cancel();
      return new Response(null, {
        status: 416,
        headers: { ...SECURITY_HEADERS, "Content-Range": `bytes */${size}`, "Accept-Ranges": "bytes" },
      });
    }

    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));

    if (head) {
      if (body === null) await response.body?.cancel();
      return new Response(null, { status: 206, headers });
    }
    // Stream full-clip range requests (e.g. Chromium's initial "bytes=0-")
    // directly without buffering the whole file in Worker memory.
    if (body === null && start === 0 && end === size - 1) {
      return new Response(response.body, { status: 206, headers });
    }

    const bytes = body ?? (await response.arrayBuffer());
    return new Response(new Uint8Array(bytes, start, end - start + 1), { status: 206, headers });
  },
};

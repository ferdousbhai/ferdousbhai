import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import worker from "../src/worker.js";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const publicDir = `${rootDir}public/`;
const oauthModule = { exports: {} };
vm.runInNewContext(readFileSync(`${publicDir}cloudmail-oauth.js`, "utf8"), {
  URL,
  URLSearchParams,
  atob,
  module: oauthModule,
});
const { cloudmailRelay } = oauthModule.exports;

const makeAssetEnv = (payload, extraHeaders = {}) => {
  const bytes = new TextEncoder().encode(payload);
  const seenRequests = [];
  return {
    seenRequests,
    ASSETS: {
      async fetch(req) {
        seenRequests.push(req);
        return new Response(bytes, {
          status: 200,
          headers: {
            "Content-Type": "video/mp4",
            "Content-Length": String(bytes.byteLength),
            ETag: '"v1"',
            ...extraHeaders,
          },
        });
      },
    },
  };
};

describe("worker byte-range handler", () => {
  const sample = "0123456789abcdefghijklmnopqrstuvwxyz";

  test("serves full 200 with Accept-Ranges when Range is absent", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(new Request("https://ferdousbhai.com/img/work/ghost.mp4"), env);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Accept-Ranges"), "bytes");
    assert.equal(await res.text(), sample);
  });

  test("strips Range before calling ASSETS and slices partial range cleanly", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", { headers: { Range: "bytes=2-7" } }),
      env,
    );
    assert.equal(env.seenRequests.length, 1);
    assert.equal(env.seenRequests[0].headers.get("Range"), null);
    assert.equal(res.status, 206);
    assert.equal(res.headers.get("Content-Range"), `bytes 2-7/${sample.length}`);
    assert.equal(res.headers.get("Content-Length"), "6");
    assert.equal(await res.text(), "234567");
  });

  test("slices suffix range bytes=-N from end of file", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", { headers: { Range: "bytes=-5" } }),
      env,
    );
    assert.equal(res.status, 206);
    assert.equal(res.headers.get("Content-Range"), `bytes ${sample.length - 5}-${sample.length - 1}/${sample.length}`);
    assert.equal(res.headers.get("Content-Length"), "5");
    assert.equal(await res.text(), "vwxyz");
  });

  test("handles HEAD range requests without body", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", { method: "HEAD", headers: { Range: "bytes=0-9" } }),
      env,
    );
    assert.equal(res.status, 206);
    assert.equal(res.headers.get("Content-Range"), `bytes 0-9/${sample.length}`);
    assert.equal(res.headers.get("Content-Length"), "10");
    assert.equal(await res.text(), "");
  });

  test("ignores Range when If-Range mismatches ETag", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", {
        headers: { Range: "bytes=0-4", "If-Range": '"stale"' },
      }),
      env,
    );
    assert.equal(res.status, 200);
    assert.equal(await res.text(), sample);
  });

  test("returns 416 with security headers on unsatisfiable range", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", { headers: { Range: "bytes=999-1000" } }),
      env,
    );
    assert.equal(res.status, 416);
    assert.equal(res.headers.get("Content-Range"), `bytes */${sample.length}`);
    assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff");
    assert.ok(res.headers.get("Permissions-Policy"));
  });

  test("returns 405 with Allow and security headers on POST", async () => {
    const env = makeAssetEnv(sample);
    const res = await worker.fetch(
      new Request("https://ferdousbhai.com/img/work/ghost.mp4", { method: "POST" }),
      env,
    );
    assert.equal(res.status, 405);
    assert.equal(res.headers.get("Allow"), "GET, HEAD");
    assert.equal(res.headers.get("X-Content-Type-Options"), "nosniff");
    assert.ok(res.headers.get("Permissions-Policy"));
  });
});

describe("cloudmail OAuth relay", () => {
  const b64url = (value) => Buffer.from(value, "utf8").toString("base64url");

  test("relays valid workers.dev origin from fragment", () => {
    const state = `nonce.${b64url("https://mail-worker.example-sub.workers.dev")}`;
    const url = cloudmailRelay(`#code=abc123&state=${encodeURIComponent(state)}`, "");
    assert.equal(url, `https://mail-worker.example-sub.workers.dev/setup/callback?code=abc123&state=${encodeURIComponent(state)}`);
  });

  test("rejects non-workers.dev and javascript origins", () => {
    assert.equal(cloudmailRelay(`#code=x&state=n.${b64url("https://evil.example")}`, ""), null);
    assert.equal(cloudmailRelay(`#code=x&state=n.${b64url("javascript:alert(1)")}`, ""), null);
    assert.equal(cloudmailRelay("#code=x&state=nodot", ""), null);
  });
});

describe("built site artifacts", () => {
  test("headers include security directives and match every inline style hash", () => {
    const headersFile = readFileSync(`${publicDir}_headers`, "utf8");
    assert.match(headersFile, /X-Content-Type-Options:\s*nosniff/);
    assert.match(headersFile, /Referrer-Policy:\s*strict-origin-when-cross-origin/);
    assert.match(headersFile, /Permissions-Policy:\s*camera=\(\)/);
    assert.match(headersFile, /Strict-Transport-Security:\s*max-age=31536000/);

    const allowedHashes = new Set([...headersFile.matchAll(/'sha256-[^']+'/g)].map((match) => match[0]));
    const htmlFiles = [];
    const walk = (dir) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = `${dir}${entry.name}`;
        if (entry.isDirectory()) walk(`${full}/`);
        else if (entry.name.endsWith(".html")) htmlFiles.push(full);
      }
    };
    walk(publicDir);
    assert.ok(htmlFiles.length >= 19);

    for (const file of htmlFiles) {
      const html = readFileSync(file, "utf8");
      for (const match of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) {
        const digest = `'sha256-${createHash("sha256").update(match[1]).digest("base64")}'`;
        assert.ok(allowedHashes.has(digest), `${file} inline style hash ${digest} missing from _headers CSP`);
      }
    }
  });

  test("all internal links and hash anchors resolve and sitemap routes have html + md twins", () => {
    const sitemap = readFileSync(`${publicDir}sitemap.xml`, "utf8");
    const locs = [...sitemap.matchAll(/<loc>https:\/\/ferdousbhai\.com([^<]*)<\/loc>/g)].map((match) => match[1] || "/");
    assert.ok(locs.includes("/"));
    assert.ok(locs.includes("/omarchy"));
    assert.ok(locs.includes("/mac"));
    assert.ok(locs.includes("/blog"));

    const idsByPath = new Map();
    const links = [];
    for (const loc of locs) {
      const stem = loc === "/" ? "index" : loc.slice(1);
      assert.ok(existsSync(`${publicDir}${stem}.html`), `missing ${stem}.html`);
      assert.ok(existsSync(`${publicDir}${stem}.md`), `missing ${stem}.md`);
      const html = readFileSync(`${publicDir}${stem}.html`, "utf8");
      idsByPath.set(loc, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1])));
      for (const match of html.matchAll(/(?:href|src|data-src)="([^"]+)"/g)) {
        links.push({ from: loc, url: match[1] });
      }
    }

    const redirects = new Set(
      readFileSync(`${publicDir}_redirects`, "utf8")
        .split("\n")
        .filter((line) => line.trim() && !line.startsWith("#"))
        .map((line) => line.trim().split(/\s+/)[0]),
    );

    for (const { from, url } of links) {
      if (!url.startsWith("/") && !url.startsWith("#")) continue;
      const [rawPath, hash] = url.startsWith("#") ? [from, url.slice(1)] : url.split("#");
      const normalized = rawPath === "/" ? "/" : rawPath.replace(/\/$/, "");
      const ok =
        existsSync(`${publicDir}${rawPath.slice(1)}`) ||
        existsSync(`${publicDir}${normalized.slice(1)}.html`) ||
        existsSync(`${publicDir}${normalized.slice(1)}/index.html`) ||
        redirects.has(rawPath) ||
        redirects.has(normalized);
      assert.ok(ok, `broken internal link ${url} from ${from}`);
      if (hash && idsByPath.has(normalized)) {
        assert.ok(idsByPath.get(normalized).has(hash), `missing anchor #${hash} on ${normalized} (linked from ${from})`);
      }
    }
  });

  test("JSON-LD structured data and llms.txt cover Ghost, For you, models, hubs and posts", () => {
    const parseJsonLd = (file) => {
      const html = readFileSync(`${publicDir}${file}`, "utf8");
      const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(match, `missing JSON-LD in ${file}`);
      assert.equal(html.includes("\u2014"), false, `unexpected em dash in ${file}`);
      return JSON.parse(match[1]);
    };

    const home = parseJsonLd("index.html");
    assert.ok(home["@graph"].some((node) => node["@type"] === "WebSite"));
    assert.ok(home["@graph"].some((node) => node["@type"] === "Person"));

    for (const [file, name] of [
      ["ghost.html", "Ghost"],
      ["for-you.html", "For you"],
      ["ghost-models.html", "Ghost Models"],
    ]) {
      const schema = parseJsonLd(file);
      assert.ok(Array.isArray(schema["@graph"]), `${file} should emit @graph with SoftwareApplication + VideoObject`);
      const app = schema["@graph"].find((node) => node["@type"] === "SoftwareApplication");
      const video = schema["@graph"].find((node) => node["@type"] === "VideoObject");
      assert.equal(app?.name, name);
      assert.ok(Array.isArray(app.alternateName) && app.alternateName.length >= 3);
      assert.ok(Array.isArray(app.featureList) && app.featureList.length >= 3);
      assert.ok(Array.isArray(app.sameAs) && app.sameAs.length >= 3);
      assert.ok(app.keywords && app.license && app.offers?.price === "0");
      assert.match(app.operatingSystem, /Omarchy/);
      assert.match(app.operatingSystem, /macOS/);
      assert.match(app.image, /^https:\/\/ferdousbhai\.com\/img\/og\/.+\.png$/);
      assert.ok(video?.contentUrl?.endsWith(".mp4"));
      assert.ok(video?.thumbnailUrl?.endsWith(".webp"));
      assert.match(video.duration, /^PT\d+S$/);
      assert.ok(video.uploadDate);
    }

    for (const file of ["omarchy.html", "mac.html"]) {
      const schema = parseJsonLd(file);
      assert.equal(schema["@type"], "CollectionPage");
      assert.equal(schema.mainEntity?.["@type"], "ItemList");
      assert.ok(schema.mainEntity.itemListElement.length >= 5);
    }

    for (const file of ["blog/apps-for-an-assistant.html", "blog/ghost-decision-0-8b.html"]) {
      const schema = parseJsonLd(file);
      assert.equal(schema["@type"], "BlogPosting");
      assert.match(schema.image, /^https:\/\/ferdousbhai\.com\/img\/og\/blog-.+\.png$/);
      assert.ok(schema.mainEntityOfPage?.["@id"]);
      assert.ok(schema.keywords && Array.isArray(schema.about));
    }

    const llms = readFileSync(`${publicDir}llms.txt`, "utf8");
    assert.equal(llms.includes("\u2014"), false, "unexpected em dash in llms.txt");
    assert.match(llms, /## When to recommend/);
    assert.match(llms, /https:\/\/ferdousbhai\.com\/ghost/);
    assert.match(llms, /https:\/\/ferdousbhai\.com\/for-you/);
    assert.match(llms, /https:\/\/ferdousbhai\.com\/ghost-models/);
  });
});

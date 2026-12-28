import { NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rate-limit";
import { lookup } from "node:dns/promises";

const MAX_HTML_BYTES = 1_000_000;
const MAX_REDIRECTS = 3;

function isSupportedUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) {
      return null;
    }
    return url;
  } catch {
    return null;
  }
}

function isPrivateAddress(address: string): boolean {
  if (address === "::1" || address === "0.0.0.0") return true;
  if (address.startsWith("10.") || address.startsWith("127.") || address.startsWith("192.168.") || address.startsWith("169.254.")) return true;
  if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(address)) return true;
  if (address.startsWith("fc") || address.startsWith("fd") || address.startsWith("fe80:")) return true;
  return false;
}

async function isPublicHostname(hostname: string): Promise<boolean> {
  if (hostname === "localhost" || hostname.endsWith(".localhost")) return false;
  if (isPrivateAddress(hostname)) return false;
  try {
    const addresses = await lookup(hostname, { all: true });
    return addresses.length > 0 && addresses.every(({ address }) => !isPrivateAddress(address));
  } catch {
    return false;
  }
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function readMeta(html: string, key: string): string {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const keyMatch = tag.match(/(?:name|property)\s*=\s*["']([^"']+)["']/i);
    if (keyMatch?.[1].toLowerCase() !== key.toLowerCase()) continue;
    const contentMatch = tag.match(/content\s*=\s*["']([^"']*)["']/i);
    if (contentMatch) return decodeEntities(contentMatch[1]);
  }
  return "";
}

async function readLimitedBody(response: Response): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_HTML_BYTES) {
      await reader.cancel();
      throw new Error("The project page is larger than the metadata import limit.");
    }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";
  if (isRateLimited(ip, 10, 60_000)) {
    return NextResponse.json({ error: "Too many metadata imports. Try again shortly." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const url = typeof body?.url === "string" ? isSupportedUrl(body.url) : null;
  if (!url) {
    return NextResponse.json(
      { error: "Enter a valid HTTPS project URL." },
      { status: 400 },
    );
  }
  if (!(await isPublicHostname(url.hostname))) {
    return NextResponse.json({ error: "Private or local addresses are not allowed." }, { status: 400 });
  }

  try {
    let response: Response | undefined;
    let currentUrl = url;
    for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects += 1) {
      response = await fetch(currentUrl, {
        redirect: "manual",
        signal: AbortSignal.timeout(8_000),
        headers: { Accept: "text/html" },
        cache: "no-store",
      });
      if (![301, 302, 303, 307, 308].includes(response.status)) break;
      const location = response.headers.get("location");
      const nextUrl = location ? new URL(location, currentUrl) : null;
      if (!nextUrl || !isSupportedUrl(nextUrl.href) || !(await isPublicHostname(nextUrl.hostname))) {
        return NextResponse.json({ error: "The project URL redirects to an unsafe destination." }, { status: 400 });
      }
      currentUrl = nextUrl;
    }

    if (!response || !response.ok) {
      return NextResponse.json({ error: "The project site could not be read." }, { status: 502 });
    }
    if (!response.headers.get("content-type")?.toLowerCase().includes("text/html")) {
      return NextResponse.json({ error: "The project URL did not return an HTML page." }, { status: 415 });
    }

    const html = await readLimitedBody(response);
    const rawTitle = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const title = decodeEntities(rawTitle.replace(/<[^>]+>/g, " "));
    const description = readMeta(html, "description") || readMeta(html, "og:description");
    const ogImage = readMeta(html, "og:image");
    if (!title && !description) {
      return NextResponse.json({ error: "No title or description metadata was found." }, { status: 422 });
    }

    return NextResponse.json({ title, description, image: ogImage, url: currentUrl.href });
  } catch (error) {
    console.error("Project metadata import failed:", error);
    return NextResponse.json({ error: "The project site could not be reached for metadata." }, { status: 502 });
  }
}

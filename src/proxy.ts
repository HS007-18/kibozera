import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const MALICIOUS_PROBE_PATTERNS: readonly RegExp[] = [
  /\/wp-admin(\/|$)/i,
  /\/wp-login/i,
  /\/\.env(\/|\.|$)/i,
  /\/\.git(\/|$)/i,
  /\/phpinfo/i,
  /xmlrpc\.php/i,
  /\.php$/i,
];

const DISALLOWED_PUBLIC_METHODS = new Set(["TRACE", "TRACK", "DELETE", "PUT"]);

const STATIC_OR_DATA_EXT_RE =
  /\.(?:png|jpg|jpeg|webp|avif|svg|ico|gif|woff|woff2|ttf|otf|eot|txt|xml|json|webmanifest|html|css|js|map)$/i;

const SKIP_CSP_PATHS = new Set([
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/manifest.webmanifest",
  "/opengraph-image",
  "/twitter-image",
]);

function safeDecode(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

function buildPageCsp(nonce: string, isDev: boolean, isHttps: boolean): string {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob:",
    "connect-src 'self' https://challenges.cloudflare.com",
    "frame-src 'self' https://challenges.cloudflare.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];

  if (isHttps) {
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const decodedPath = safeDecode(pathname);

  // 1. Immediately block common vulnerability & CMS scanner probes
  const isProbe = MALICIOUS_PROBE_PATTERNS.some(
    (pattern) => pattern.test(pathname) || pattern.test(decodedPath)
  );
  if (isProbe) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  // 2. Reject disallowed HTTP methods (TRACE, TRACK, DELETE, PUT) on public routes
  const method = request.method.toUpperCase();
  if (DISALLOWED_PUBLIC_METHODS.has(method)) {
    return new NextResponse("Method Not Allowed", {
      status: 405,
      headers: {
        Allow: pathname.startsWith("/api/") ? "POST, OPTIONS" : "GET, HEAD, OPTIONS",
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 3. Skip nonce generation for API endpoints, prefetches, and static metadata/assets
  const isPrefetch =
    request.headers.get("next-router-prefetch") !== null ||
    request.headers.get("purpose") === "prefetch";

  if (
    isPrefetch ||
    pathname.startsWith("/api/") ||
    SKIP_CSP_PATHS.has(pathname) ||
    STATIC_OR_DATA_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // 4. Generate per-request cryptographic nonce for strict CSP without 'unsafe-inline' scripts
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  const csp = buildPageCsp(nonce, isDev, isHttps);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

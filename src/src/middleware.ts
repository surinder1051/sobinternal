import { NextRequest, NextResponse } from "next/server";
import { validateNonce } from "./helpers/noncehelper";
import createMiddleware from 'next-intl/middleware';
import { routing } from "../i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  if (/\/{2,}/.test(path)) {
    request.nextUrl.pathname = `/not-found`;
    return NextResponse.redirect(request.nextUrl);
  }

  if (path.startsWith("/_next/static/chunks")) {
    return NextResponse.next();
  }

  if (path.startsWith("/api/services")) {
    if (process.env.ACCESS_CONTROL_ALLOW_ORIGIN?.trim()) {
      const origin = request.headers.get("Origin");
      const allowedOrigins =
        process.env.ACCESS_CONTROL_ALLOW_ORIGIN?.split(",") || [];
      if (!allowedOrigins.includes(origin || "")) {
        return NextResponse.json(
          { error: "Something went wrong." },
          { status: 403 }
        );
      }
    }
  } else if (
    path.startsWith("/api/revalidate") ||
    (request.method === "DELETE" && path.startsWith("/api/cache")) ||
    (request.method === "GET" && path.startsWith("/api/cache"))
  ) {
    const secretKey = request.headers.get("x-secret-key");
    try {
      const validSecretKey = process.env.API_VALIDATION_SECRET;
      if (secretKey !== validSecretKey) {
        return NextResponse.json({ error: "Unauthorized!" }, { status: 401 });
      }
    } catch (error) {
      console.error("API secret key validation error:", error);
      return NextResponse.json(
        { error: "Something went wrong!" },
        { status: 400 }
      );
    }
  } else if (path.startsWith("/api/") && !path.includes("/health")) {
    const nonceToken = request.headers.get("x-nonce-token");
    if (!nonceToken) {
      return NextResponse.json(
        { error: "Missing nonce token" },
        { status: 403 }
      );
    }

    const nonceData = validateNonce(nonceToken);
    if (!nonceData) {
      return NextResponse.json(
        { error: "Invalid or expired nonce" },
        { status: 403 }
      );
    }
  }

  if (path.includes("/api")) {
    return NextResponse.next();
  }


  const i18nResponse = handleI18nRouting(request);
  let response = i18nResponse;

  if (response.url && new URL(response.url).pathname.startsWith("/404")) {
      return NextResponse.redirect(new URL("/not-found", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next|_vercel|.*\\..*).*)',
  ],
};
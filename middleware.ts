import { NextRequest, NextResponse } from "next/server";
import { detectLocale, LOCALE_COOKIE, LOCALE_HEADER } from "@/lib/i18n/locale";

export function middleware(request: NextRequest) {
  const locale = detectLocale(
    request.headers.get("accept-language"),
    request.cookies.get(LOCALE_COOKIE)?.value
  );

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, locale);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)",
  ],
};

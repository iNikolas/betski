import { NextRequest, NextResponse } from "next/server";

import { routes } from "@/config/navigation";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === routes.home) {
    return NextResponse.redirect(new URL(routes.dashboard, request.url));
  }

  return NextResponse.next();
}

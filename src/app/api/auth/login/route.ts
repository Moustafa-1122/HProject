import { NextRequest, NextResponse } from "next/server";
import { AuthService } from "../../../../services/AuthService";
import { loginSchema } from "../../../../types/auth";
import { validate } from "../../../../lib/validate";
import { SESSION_COOKIE, SESSION_MAX_AGE } from "../../../../lib/auth";
import { logError } from "../../../../lib/logger";
import UnauthorizedException from "../../../../exceptions/unauthorized-exception";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const { data, errorResponse } = validate(loginSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const { token } = await AuthService.login(data);
    const response = NextResponse.json({ message: "signed in" }, { status: 200 });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return response;
  } catch (error: any) {
    if (error instanceof UnauthorizedException) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    logError("POST /api/auth/login failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}
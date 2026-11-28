import { NextResponse } from "next/server";
import { ZodType } from "zod";

export function validate<T>(schema: ZodType<T>, data: unknown) {
  const result = schema.safeParse(data);
  if (!result.success) {
    return {
      data: null,
      errorResponse: NextResponse.json({ error: result.error.issues[0].message }, { status: 400 }),
    } as const;
  }
  return { data: result.data, errorResponse: null } as const;
}
import { appendFile, mkdir } from "fs/promises";
import path from "path";

type LogLevel = "info" | "warn" | "error";

const isProd = process.env.NODE_ENV === "production";

// Errors are also saved to <project root>/logs/errors.log (one JSON line per error).
// Skipped on Vercel because its filesystem is read-only.
const LOG_DIR = path.join(process.cwd(), "logs");
const ERROR_LOG_FILE = path.join(LOG_DIR, "errors.log");
const canWriteFile = !process.env.VERCEL;

async function writeToFile(line: string) {
  if (!canWriteFile) return;
  try {
    await mkdir(LOG_DIR, { recursive: true });
    await appendFile(ERROR_LOG_FILE, line + "\n", "utf8");
  } catch {
    // Logging must never crash the request
  }
}

// Turn anything thrown (Error, Prisma error, string, object) into a plain object
function serializeError(error: unknown) {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      // Prisma errors carry a code like "P2002"
      code: (error as any).code,
      stack: error.stack,
    };
  }
  return { message: String(error) };
}

function write(level: LogLevel, message: string, error?: unknown) {
  const entry = {
    level,
    time: new Date().toISOString(),
    message,
    ...(error !== undefined && { error: serializeError(error) }),
  };

  if (level === "error") {
    void writeToFile(JSON.stringify(entry));
  }

  if (isProd) {
    // One JSON line per log: easy to search in hosting logs (Vercel, etc.)
    const line = JSON.stringify(entry);
    if (level === "error") console.error(line);
    else if (level === "warn") console.warn(line);
    else console.log(line);
    return;
  }

  // Development: readable output with the full stack trace
  const prefix = `[${level.toUpperCase()}] ${message}`;
  if (level === "error") console.error(prefix, error ?? "");
  else if (level === "warn") console.warn(prefix, error ?? "");
  else console.log(prefix, error ?? "");
}

export function logError(message: string, error?: unknown) {
  write("error", message, error);
}

export function logWarn(message: string, error?: unknown) {
  write("warn", message, error);
}

export function logInfo(message: string) {
  write("info", message);
}
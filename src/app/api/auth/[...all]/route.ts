import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth/server";

const ATTEMPTS = 3;

async function wasNotSaved(response: Response) {
  if (response.status !== 422) return false;
  const body = await response.clone().json().catch(() => null);
  return body?.code === "FAILED_TO_CREATE_USER";
}

/**
 * MongoDB can refuse a sign-up with "please retry" when two writes meet. Better Auth replaces
 * that error with its own, so the driver's retry never runs. Nothing was saved, so ask again.
 */
async function handle(request: Request) {
  const auth = await getAuth();
  if (!new URL(request.url).pathname.endsWith("/sign-up/email")) return auth.handler(request);

  for (let attempt = 1; ; attempt++) {
    const response = await auth.handler(request.clone());
    if (attempt === ATTEMPTS || !(await wasNotSaved(response))) return response;
    await new Promise((resolve) => setTimeout(resolve, attempt * 200));
  }
}

export const { GET, POST } = toNextJsHandler(handle);

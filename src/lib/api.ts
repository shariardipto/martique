import type { Page } from "./types";

const BASE = `${(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000").replace(/\/$/, "")}/api/v1`;

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

async function read<T>(response: Response): Promise<T> {
  if (response.status === 204) return undefined as T;
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const error = body?.error;
    throw new ApiError(
      response.status,
      error?.code ?? "UNKNOWN",
      error?.message ?? "Something went wrong. Please try again.",
      error?.fields,
    );
  }
  return body as T;
}

const offline = () =>
  new ApiError(0, "OFFLINE", "We can't reach Martique right now. Check your connection and try again.");

/** For pages rendered on the server. Public data only, refreshed every minute. */
export async function publicApi<T>(path: string, { revalidate = 60, region }: { revalidate?: number; region?: string } = {}) {
  return read<T>(
    await fetch(`${BASE}${path}`, { next: { revalidate }, headers: region ? { "X-Region": region } : undefined }),
  );
}

/** The same, but a page section can live without its data. */
export const publicList = <T>(path: string): Promise<T[]> =>
  publicApi<{ data: T[] }>(path)
    .catch(() => publicApi<{ data: T[] }>(path))
    .then(
      ({ data }) => data,
      () => [],
    );

interface Options {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
  /** Public data that needs no login. */
  guest?: boolean;
}

/** For the browser. Adds the login token and the visitor's region. */
export async function api<T>(path: string, { method = "GET", body, signal, guest }: Options = {}): Promise<T> {
  const [{ getToken, forgetToken }, { readRegion }] = await Promise.all([
    import("./auth/client"),
    import("./region"),
  ]);

  const send = async () => {
    const token = guest ? null : await getToken();
    const isFile = body instanceof Blob;
    return fetch(`${BASE}${path}`, {
      method,
      signal,
      headers: {
        "X-Region": readRegion(),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(body !== undefined && {
          "Content-Type": isFile ? body.type || "application/octet-stream" : "application/json",
        }),
      },
      body: body === undefined ? undefined : isFile ? body : JSON.stringify(body),
    }).catch((error) => {
      if (error instanceof DOMException && error.name === "AbortError") throw error;
      throw offline();
    });
  };

  let response = await send();
  if (response.status === 401 && !guest) {
    // The token may have just expired. Get a new one and try once more.
    forgetToken();
    response = await send();
  }
  return read<T>(response);
}

export type { Page };

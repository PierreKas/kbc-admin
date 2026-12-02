// Thin fetch wrapper for kbc-backend - base URL, bearer-token auth, envelope
// unwrapping, normalized errors. Same shape as kbc-website's own apiClient.js,
// plus the token handling that one doesn't need (every kbc-website call is
// public; everything here except login needs a session).

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8091";
const API_BASE_URL = import.meta.env.PROD
  ? ""
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:8081";

export class ApiError extends Error {
  status: number | string;
  code: string;

  constructor(status: number | string, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

const TOKEN_STORAGE_KEY = "kbc-admin.token.v1";

// Read synchronously at module load (not in a React effect) so the token is
// already available the instant any api/*.ts call fires.
let authToken: string | null = (() => {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
})();

export function getAuthToken(): string | null {
  return authToken;
}

export function setAuthToken(token: string | null): void {
  authToken = token;
  try {
    if (token) sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    else sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // storage unavailable (private browsing, quota) - ignore
  }
}

let unauthorizedHandler: (() => void) | null = null;
/** A 401 from any call (expired/invalid token) logs the admin out everywhere. */
export function setUnauthorizedHandler(handler: () => void): void {
  unauthorizedHandler = handler;
}

interface RequestOptions {
  method?: string;
  body?: unknown;
  auth?: boolean;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: { code: string; message: string };
}

async function request<T>(
  path: string,
  { method = "GET", body, auth = true }: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (auth && authToken) headers.Authorization = `Bearer ${authToken}`;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      "NETWORK_ERROR",
      "NETWORK_ERROR",
      "Could not reach the server. Please check your connection and try again.",
    );
  }

  const text = await response.text();
  let envelope: ApiEnvelope<T> | null = null;
  if (text) {
    try {
      envelope = JSON.parse(text) as ApiEnvelope<T>;
    } catch {
      throw new ApiError(response.status, "PARSING_ERROR", "Unreadable server response.");
    }
  }

  if (!response.ok) {
    if (response.status === 401) unauthorizedHandler?.();
    const error = envelope?.error;
    throw new ApiError(
      response.status,
      error?.code ?? "UNKNOWN_ERROR",
      error?.message ?? "An unexpected error occurred.",
    );
  }

  return envelope?.data as T;
}

export const api = {
  get: <T,>(path: string, options?: RequestOptions) => request<T>(path, { ...options, method: "GET" }),
  post: <T,>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>(path, { ...options, method: "POST", body }),
};

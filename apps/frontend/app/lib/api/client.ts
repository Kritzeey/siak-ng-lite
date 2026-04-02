export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiResponse {
  success: boolean;
  message?: string;
  data?: unknown;
}

export async function getCookie(name: string): Promise<string | null> {
  const cookie = await cookieStore.get(name);

  return cookie?.value ?? null;
}

export async function setCookie(
  name: string,
  value: string,
  days: number,
): Promise<void> {
  await cookieStore.set({
    name,
    value,
    expires: Date.now() / 1000 + days * 86400,
    path: "/",
    sameSite: "strict",
  });
}

export async function deleteCookie(name: string): Promise<void> {
  await cookieStore.delete(name);
}

export async function baseFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const token = await getCookie("token");

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
    ...options,
  });

  let data: ApiResponse;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(
      `Request failed: ${response.status} ${response.statusText}`,
      response.status,
    );
  }

  if (!response.ok || !data.success) {
    throw new ApiError(
      data.message ?? "An unexpected error occurred",
      response.status,
    );
  }

  return data.data as T;
}

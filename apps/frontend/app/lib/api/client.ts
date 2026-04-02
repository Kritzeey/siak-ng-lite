let storedToken: string | null = null;

export function setStoredToken(token: string): void {
  storedToken = token;
}

export function getStoredToken(): string | null {
  return storedToken;
}

export function clearStoredToken(): void {
  storedToken = null;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function baseFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const token = getStoredToken();

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new ApiError(
      data.message ?? "An unexpected error occurred",
      response.status,
    );
  }

  return data.data as T;
}

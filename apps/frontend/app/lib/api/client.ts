export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiResponse {
  success: boolean;
  message?: string;
  error?: string;
  statusCode?: number;
  data?: unknown;
}

export async function baseFetch<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    credentials: "include",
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
      data.error,
    );
  }

  return data.data as T;
}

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
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    credentials: "include",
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

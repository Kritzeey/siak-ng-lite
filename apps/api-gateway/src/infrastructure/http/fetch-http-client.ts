import type {
  ForwardOptions,
  IHttpClient,
} from "../../application/ports/http-client.interface";

export class FetchHttpClient implements IHttpClient {
  async forward<T>(
    options: ForwardOptions,
  ): Promise<{ status: number; data: T }> {
    const url = new URL(options.path, options.baseUrl);

    if (options.query) {
      Object.entries(options.query).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      method: options.method,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body:
        options.body && !["GET", "HEAD"].includes(options.method)
          ? JSON.stringify(options.body)
          : undefined,
    });

    const data = (await response.json()) as T;

    return { status: response.status, data };
  }
}

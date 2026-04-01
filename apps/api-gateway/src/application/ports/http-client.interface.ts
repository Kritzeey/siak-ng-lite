export interface ForwardOptions {
  method: string;
  path: string;
  body?: unknown;
  headers?: Record<string, string>;
  query?: Record<string, string>;
  baseUrl: string;
}

export interface IHttpClient {
  forward<T>(options: ForwardOptions): Promise<{ status: number; data: T }>;
}

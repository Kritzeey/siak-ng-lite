import { baseFetch, setCookie, deleteCookie } from "./client";
import type { User, SignUpRequest, LogInRequest } from "../types/auth";

const API_BASE = `${import.meta.env.VITE_API_GATEWAY_URL}/v1/auth`;

export async function signUp(request: SignUpRequest): Promise<User> {
  return baseFetch<User>(`${API_BASE}/sign-up`, {
    method: "POST",
    body: JSON.stringify(request),
  });
}

export async function logIn(request: LogInRequest): Promise<void> {
  const result = await baseFetch<{ token: string }>(`${API_BASE}/log-in`, {
    method: "POST",
    body: JSON.stringify(request),
  });

  setCookie("token", result.token, 1);
}

export async function logOut(): Promise<void> {
  await baseFetch(`${API_BASE}/logout`, {
    method: "POST",
  });

  deleteCookie("token");
}

export async function getSession(): Promise<User> {
  return baseFetch<User>(`${API_BASE}/me`);
}

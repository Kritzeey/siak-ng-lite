import { redirect } from "react-router";
import { clearStoredToken } from "~/lib/api/client";

const API_BASE = `${import.meta.env.VITE_API_GATEWAY_URL}/v1/auth`;

export async function action() {
  await fetch(`${API_BASE}/logout`, {
    method: "POST",
  });
  clearStoredToken();
  throw redirect("/login");
}

export default function Logout() {
  return null;
}

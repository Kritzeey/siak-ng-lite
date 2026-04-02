import { redirect } from "react-router";

export async function action() {
  await fetch("/v1/auth/logout", {
    method: "POST",
    credentials: "include",
  });
  throw redirect("/login");
}

export default function Logout() {
  return null;
}

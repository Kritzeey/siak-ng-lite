import { redirect } from "react-router";
import { logOut } from "~/lib/api/auth";

export async function action() {
  await logOut();

  throw redirect("/login");
}

export default function Logout() {
  return null;
}

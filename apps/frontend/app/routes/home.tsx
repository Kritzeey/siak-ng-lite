import { redirect } from "react-router";
import { getSession } from "~/lib/api/auth";

export async function loader() {
  try {
    const user = await getSession();
    if (user.role === "LECTURER") {
      throw redirect("/dashboard/lecturer");
    }
    throw redirect("/dashboard/student");
  } catch {
    throw redirect("/login");
  }
}

export default function Home() {
  return null;
}

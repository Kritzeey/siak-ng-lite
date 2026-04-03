import { redirect } from "react-router";
import { getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";

export async function loader() {
  try {
    await getSession();
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) {
      throw redirect("/login");
    }

    throw e;
  }

  throw redirect("/dashboard");
}

export default function Home() {
  return <main>Hello World</main>;
}

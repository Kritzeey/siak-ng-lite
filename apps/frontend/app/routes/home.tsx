import { useEffect } from "react";
import { useNavigate } from "react-router";
import { getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    void (async () => {
      try {
        await getSession();
        navigate("/dashboard", { replace: true });
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        throw error;
      }
    })();
  }, [navigate]);

  return <main className="p-4">Redirecting...</main>;
}

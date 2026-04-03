import { useEffect } from "react";
import { useNavigate } from "react-router";
import { logOut } from "~/lib/api/auth";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    void (async () => {
      await logOut();
      navigate("/login", { replace: true });
    })();
  }, [navigate]);

  return <main className="p-4">Logging out...</main>;
}

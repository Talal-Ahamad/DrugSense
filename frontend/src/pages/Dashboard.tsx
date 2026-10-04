import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";

function Dashboard() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      localStorage.removeItem("access_token");
      sessionStorage.removeItem("access_token");

      navigate("/login", { replace: true });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#f7f9fa]">
      <h1 className="text-3xl font-bold text-[#00664f]">
        Dashboard
      </h1>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="rounded-md bg-[#107b62] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0b6b55] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loggingOut ? "Logging out..." : "Log out"}
      </button>
    </main>
  );
}

export default Dashboard;
import { useState } from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      if (rememberMe) {
        localStorage.setItem("access_token", response.access_token);
      } else {
        sessionStorage.setItem("access_token", response.access_token);
      }

      navigate("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unable to log in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fa] px-4 py-6">
      <div className="w-full max-w-[410px]">
        {/* Brand Header */}
        <header className="mb-6 -translate-y-3 text-center">
          <h1 className="text-[28px] font-bold text-[#00664f]">
            DrugSense
          </h1>

          <p className="mt-1 text-[11px] text-gray-700">
            Clinical AI Decision Support
          </p>
        </header>

        {/* Login Card */}
        <div className="rounded-[10px] border border-gray-200 bg-white px-5 py-6 shadow-sm sm:px-6">
          {/* Card Header */}
          <div className="mb-6 text-center">
            <h2 className="text-[20px] font-semibold text-black">
              Welcome back
            </h2>

            <p className="mt-1.5 text-[11px] text-gray-600">
              Sign in to continue to DrugSense.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-[12px] font-medium text-black"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane.doe@hospital.edu"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-[12px] font-medium text-black"
                >
                  Password
                </label>

              <Link
  to="/forgot-password"
  className="text-sm font-medium text-[#107b62] hover:underline"
>
  Forgot password?
</Link>
              </div>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                disabled={loading}
                className="h-4 w-4 cursor-pointer accent-[#107b62]"
              />

              <label
                htmlFor="remember"
                className="cursor-pointer text-[11px] text-gray-700"
              >
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="h-[42px] w-full cursor-pointer rounded-md bg-[#107b62] text-[12px] font-semibold text-white transition hover:bg-[#0b6b55] focus:outline-none focus:ring-2 focus:ring-[#107b62]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Log in"}
            </button>
          </form>
        </div>

        {/* Signup Link */}
        <p className="mt-4 text-center text-[11px] text-gray-700">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-medium text-[#00664f] hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
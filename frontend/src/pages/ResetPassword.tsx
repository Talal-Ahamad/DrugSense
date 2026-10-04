import { useState } from "react";
import type { SubmitEvent } from "react";
import {
  Link,
  useSearchParams,
} from "react-router-dom";

import { resetPassword } from "../services/authService";


function ResetPassword() {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");


  const handleSubmit = async (
    event: SubmitEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (!token) {
      setError(
        "Password reset token is missing or invalid."
      );
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const responseMessage = await resetPassword(
        token,
        password
      );

      setMessage(responseMessage);
      setSuccess(true);

      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fa] px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm">

        <div className="mb-7 text-center">
          <h1 className="text-2xl font-bold text-[#00664f]">
            Reset Password
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Create a new password for your DrugSense account.
          </p>
        </div>


        {!success ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                New Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="Enter new password"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none transition focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62]"
              />
            </div>


            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Confirm New Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                required
                minLength={8}
                autoComplete="new-password"
                placeholder="Confirm new password"
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none transition focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62]"
              />
            </div>


            {error && (
              <p className="text-sm text-red-600">
                {error}
              </p>
            )}


            <button
              type="submit"
              disabled={loading || !token}
              className="w-full rounded-md bg-[#107b62] px-4 py-2.5 font-semibold text-white transition hover:bg-[#0b6b55] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Resetting..."
                : "Reset Password"}
            </button>


            {!token && (
              <p className="text-center text-sm text-red-600">
                This password reset link is invalid.
              </p>
            )}
          </form>
        ) : (
          <div className="text-center">
            <div className="mb-5 rounded-md bg-green-50 p-4">
              <p className="text-sm text-green-700">
                {message}
              </p>
            </div>

            <Link
              to="/login"
              className="inline-block rounded-md bg-[#107b62] px-5 py-2.5 font-semibold text-white transition hover:bg-[#0b6b55]"
            >
              Continue to Login
            </Link>
          </div>
        )}


        {!success && (
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm font-semibold text-[#107b62] hover:underline"
            >
              Back to Login
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}


export default ResetPassword;
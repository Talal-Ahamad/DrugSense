import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import { verifyEmail } from "../services/authService";


function VerifyEmail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState<
    "loading" | "error"
  >("loading");

  const [message, setMessage] = useState("");


  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("error");
      setMessage("Verification token is missing.");
      return;
    }


    const verify = async () => {
      try {
        const response = await verifyEmail(token);

        // Keep the new account logged in.
        localStorage.setItem(
          "access_token",
          response.access_token
        );

        // User is now verified AND authenticated.
        navigate("/dashboard", {
          replace: true,
        });
      } catch (error) {
        setStatus("error");

        setMessage(
          error instanceof Error
            ? error.message
            : "Email verification failed."
        );
      }
    };


    verify();
  }, [searchParams, navigate]);


  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fa] px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-sm">

        <h1 className="mb-4 text-2xl font-bold text-[#00664f]">
          Email Verification
        </h1>


        {status === "loading" && (
          <>
            <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#107b62]" />

            <p className="text-gray-600">
              Verifying your email...
            </p>

            <p className="mt-2 text-sm text-gray-400">
              You will be redirected automatically.
            </p>
          </>
        )}


        {status === "error" && (
          <>
            <p className="mb-6 text-red-600">
              {message}
            </p>

            <Link
              to="/login"
              className="font-semibold text-[#107b62] hover:underline"
            >
              Back to Login
            </Link>
          </>
        )}

      </div>
    </main>
  );
}


export default VerifyEmail;
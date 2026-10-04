import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!termsAccepted) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name,
        email,
        password,
        institution: institution.trim() || undefined,
      });

      navigate("/login");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unable to create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f9fa] px-4 py-4 lg:h-screen lg:overflow-hidden lg:py-5">
      {/* Brand Header */}
      <header className="mb-4 text-center">
        <h1 className="text-[28px] font-bold text-[#00664f]">
          DrugSense
        </h1>

        <p className="mt-1 text-[11px] text-gray-700">
          Clinical AI Decision Support
        </p>
      </header>

      {/* Signup Section */}
      <section className="mx-auto w-full max-w-[410px]">
        {/* Signup Card */}
        <div className="rounded-[10px] border border-gray-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          {/* Card Header */}
          <div className="mb-5 text-center">
            <h2 className="text-[20px] font-semibold text-black">
              Create your DrugSense account
            </h2>

            <p className="mt-1.5 text-[11px] text-gray-600">
              Secure access for clinical professionals.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700">
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-1 block text-[12px] font-medium text-black"
              >
                Full name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Dr. Jane Doe"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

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

            {/* Institution */}
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="institution"
                  className="text-[12px] font-medium text-black"
                >
                  Institution/Hospital
                </label>

                <span className="text-[11px] text-gray-600">
                  Optional
                </span>
              </div>

              <input
                id="institution"
                name="institution"
                type="text"
                autoComplete="organization"
                placeholder="General Medical Center"
                value={institution}
                onChange={(event) => setInstitution(event.target.value)}
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-[12px] font-medium text-black"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength={8}
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1 block text-[12px] font-medium text-black"
              >
                Confirm password
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                required
                minLength={8}
                disabled={loading}
                className="h-[38px] w-full rounded-md border border-gray-200 px-3 text-[12px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#107b62] focus:ring-1 focus:ring-[#107b62] disabled:cursor-not-allowed disabled:bg-gray-100"
              />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 pt-1">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                checked={termsAccepted}
                onChange={(event) =>
                  setTermsAccepted(event.target.checked)
                }
                required
                disabled={loading}
                className="mt-[1px] h-4 w-4 shrink-0 cursor-pointer accent-[#107b62]"
              />

              <label
                htmlFor="terms"
                className="text-[11px] leading-4 text-gray-700"
              >
                I agree to the{" "}
                <a
                  href="#"
                  className="font-medium text-[#00664f] hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#"
                  className="font-medium text-[#00664f] hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-[42px] w-full cursor-pointer rounded-md bg-[#107b62] text-[12px] font-semibold text-white transition hover:bg-[#0b6b55] focus:outline-none focus:ring-2 focus:ring-[#107b62]/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>
          </form>
        </div>

        {/* Login Link */}
        <p className="mt-4 text-center text-[11px] text-gray-700">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-[#00664f] hover:underline"
          >
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}

export default Signup;
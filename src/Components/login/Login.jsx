import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import LoginIllustration from "../../assets/LoginIllustration.jpg";
import { Link } from "react-router-dom";

export default function Login({ initialIsSignUp = false }) {
  const [isSignUp, setIsSignUp] = useState(initialIsSignUp);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [statusMessage, setStatusMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (isSignUp && password !== confirmPassword) {
      setStatusMessage("Passwords do not match.");
      return;
    }

    if (isSignUp) {
      setStatusMessage(
        "Sign-up form validated. Authentication service is not connected yet.",
      );
    } else {
      setStatusMessage(
        "Login form validated. Authentication service is not connected yet.",
      );
    }
  }

  function handleToggleMode() {
    setIsSignUp((prev) => !prev);
    setStatusMessage("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <main className="min-h-screen bg-[#DFF7F1] flex items-center justify-center p-4 sm:p-6 md:p-10 font-inter">
      <div className="w-full max-w-[880px] bg-white rounded-2xl shadow-[0_20px_50px_rgba(46,46,53,0.08)] p-5 sm:p-7 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          {/* Left illustration */}
          <div className="w-full rounded-xl overflow-hidden bg-[#E0F8F2] aspect-square md:aspect-[4/4.3] flex items-center justify-center">
            <img
              src={LoginIllustration}
              alt="Person sitting in an armchair using a laptop"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right authentication form */}
          <div className="w-full flex flex-col px-1 sm:px-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#009387] hover:text-[#02A99B] cursor-pointer underline underline-offset-4 transition-colors self-start mb-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to home page
            </Link>

            {/* Heading */}
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2E2F35]">
                {isSignUp ? "Create Account" : "Sign In"}
              </h1>

              <p className="text-sm text-[#58595D] mt-1.5">
                {isSignUp
                  ? "Create your account and get started."
                  : "Unlock your world."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Full Name - Signup only */}
              {isSignUp && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="register-name"
                    className="text-sm font-medium text-[#2E2F35]"
                  >
                    <span className="text-[#FF6D2C]">*</span> Full Name
                  </label>

                  <input
                    id="register-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-[#2E2E35]/15 bg-white px-3.5 py-2.5 text-sm text-[#2E2F35] placeholder:text-[#58595D]/60 focus:outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/20 transition"
                  />
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-email"
                  className="text-sm font-medium text-[#2E2F35]"
                >
                  <span className="text-[#FF6D2C]">*</span> Email
                </label>

                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full rounded-lg border border-[#2E2E35]/15 bg-white px-3.5 py-2.5 text-sm text-[#2E2F35] placeholder:text-[#58595D]/60 focus:outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/20 transition"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-password"
                  className="text-sm font-medium text-[#2E2F35]"
                >
                  <span className="text-[#FF6D2C]">*</span> Password
                </label>

                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={
                      isSignUp ? "new-password" : "current-password"
                    }
                    minLength={8}
                    required
                    className="w-full rounded-lg border border-[#2E2E35]/15 bg-white px-3.5 py-2.5 pr-10 text-sm text-[#2E2F35] placeholder:text-[#58595D]/60 focus:outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/20 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595D] hover:text-[#2E2E35] cursor-pointer transition-colors"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {isSignUp && (
                  <p className="text-xs text-[#58595D]">
                    Password must contain at least 8 characters.
                  </p>
                )}
              </div>

              {/* Confirm Password - Signup only */}
              {isSignUp && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="confirm-password"
                    className="text-sm font-medium text-[#2E2F35]"
                  >
                    <span className="text-[#FF6D2C]">*</span> Confirm Password
                  </label>

                  <div className="relative">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      className="w-full rounded-lg border border-[#2E2E35]/15 bg-white px-3.5 py-2.5 pr-10 text-sm text-[#2E2F35] placeholder:text-[#58595D]/60 focus:outline-none focus:border-[#009387] focus:ring-2 focus:ring-[#009387]/20 transition"
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#58595D] hover:text-[#2E2F35] cursor-pointer transition-colors"
                    >
                      {showConfirmPassword ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Status message */}
              {statusMessage && (
                <p
                  role="status"
                  className="rounded-lg bg-[#E0F8F2] text-[#009387] text-xs sm:text-sm font-medium px-3 py-2 text-center"
                >
                  {statusMessage}
                </p>
              )}

              {/* Submit and toggle buttons */}
              <div className="flex flex-col gap-3 mt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#FF6D2C] hover:bg-[#e55d20] text-white font-medium text-sm cursor-pointer transition-colors"
                >
                  {isSignUp ? "Create an account" : "Sign In"}
                </button>

                <button
                  type="button"
                  onClick={handleToggleMode}
                  className="w-full py-2.5 px-4 rounded-lg bg-white border border-[#2E2E35]/15 hover:border-[#009387] hover:text-[#009387] text-[#2E2F35] font-medium text-sm cursor-pointer transition-colors"
                >
                  {isSignUp
                    ? "Already have an account? Sign In"
                    : "Create an account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

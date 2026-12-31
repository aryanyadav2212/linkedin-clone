import { CheckCircle2, Eye, EyeOff, Info } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../components/shared/Logo";
import { ToastRegion } from "../components/shared/ToastRegion";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { isValidEmail } from "../utils/format";

export function SignInPage() {
  useDocumentTitle("Sign in (Demo)");
  const { signInDemo } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState("aarav.mehta@meridian.demo");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    signInDemo(email);
    setSubmitted(true);
    window.setTimeout(() => navigate("/"), 700);
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-canvas px-4 py-8">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="inline-flex">
          <Logo />
        </Link>
      </div>

      <main className="mx-auto my-8 w-full max-w-md">
        <div className="card p-6 sm:p-8">
          <h1 className="text-[22px] font-semibold tracking-tight text-ink">
            Sign in to Meridian
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-secondary">
            Explore the interactive workspace and saved browser state.
          </p>

          <div className="mt-4 flex items-start gap-2.5 rounded-md border border-line bg-surface-muted px-3 py-2.5 text-[12px] leading-relaxed text-ink-secondary">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>
              <strong>Frontend demo only.</strong> No server authentication is
              performed and passwords are never stored.
            </span>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-6 flex items-center gap-2.5 rounded-md border border-success/25 bg-success-soft px-4 py-3 text-[13.5px] font-medium text-success"
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span>Demo session activated. Taking you to the feed...</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Email address
                </label>
                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signin-password"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Password (demo validation only)
                </label>
                <div className="relative">
                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    placeholder="Minimum 6 characters"
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.password)}
                    className="h-10 w-full rounded-md border border-line-strong bg-surface pr-10 pl-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                    {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="h-10 w-full rounded-md bg-accent text-[13.5px] font-medium text-white transition hover:bg-accent-hover"
              >
                Continue to demo feed
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[13px] text-ink-secondary">
            Need a demo profile?{" "}
            <Link
              to="/signup"
              className="font-semibold text-accent hover:underline"
            >
              Create account UI
            </Link>
          </p>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-[12px] text-ink-muted">
        <Link to="/" className="hover:text-ink hover:underline">
          ← Back to feed
        </Link>
      </footer>
      <ToastRegion />
    </div>
  );
}

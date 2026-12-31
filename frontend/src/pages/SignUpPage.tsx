import { CheckCircle2, Eye, EyeOff, Info } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../components/shared/Logo";
import { ToastRegion } from "../components/shared/ToastRegion";
import { useApp } from "../context/AppContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { isValidEmail } from "../utils/format";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

export function SignUpPage() {
  useDocumentTitle("Create account (Demo)");
  const { signUpDemo } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};

    if (name.trim().length < 2) {
      next.name = "Enter your full name (at least 2 characters).";
    }
    if (!isValidEmail(email)) {
      next.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      next.password = "Use at least 8 characters for this demo form.";
    }
    if (confirm !== password) {
      next.confirm = "Passwords do not match.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    signUpDemo(name, email);
    setSubmitted(true);
    window.setTimeout(() => navigate("/profile/member-me"), 750);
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
            Set up your demo profile
          </h1>
          <p className="mt-1 text-[13.5px] text-ink-secondary">
            Updates the display name of the local workspace profile.
          </p>

          <div className="mt-4 flex items-start gap-2.5 rounded-md border border-line bg-surface-muted px-3 py-2.5 text-[12px] leading-relaxed text-ink-secondary">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>
              <strong>Frontend demo only.</strong> This form demonstrates client
              validation — no real account or credential storage is created.
            </span>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-6 flex items-center gap-2.5 rounded-md border border-success/25 bg-success-soft px-4 py-3 text-[13.5px] font-medium text-success"
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span>Demo profile updated. Opening your profile...</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="signup-name"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Full name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  placeholder="e.g. Aarav Mehta"
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Email address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Password (not stored)
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    placeholder="At least 8 characters"
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) {
                        setErrors((p) => ({ ...p, password: undefined }));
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

              <div>
                <label
                  htmlFor="signup-confirm"
                  className="mb-1 block text-[13px] font-medium text-ink"
                >
                  Confirm password
                </label>
                <input
                  id="signup-confirm"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  placeholder="Re-enter password"
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    if (errors.confirm) {
                      setErrors((p) => ({ ...p, confirm: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.confirm)}
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
                {errors.confirm && (
                  <p role="alert" className="mt-1 text-[12px] font-medium text-danger">
                    {errors.confirm}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="h-10 w-full rounded-md bg-accent text-[13.5px] font-medium text-white transition hover:bg-accent-hover"
              >
                Create demo profile
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[13px] text-ink-secondary">
            Already have a demo session?{" "}
            <Link
              to="/signin"
              className="font-semibold text-accent hover:underline"
            >
              Sign in UI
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

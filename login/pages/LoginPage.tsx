import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@/context/AuthContext";
import { ApiError } from "@/api/client";
import { loginSchema } from "@/validation/schemas";
import { validate, type FieldErrors } from "@/utils/validate";

const MAX_ATTEMPTS_BEFORE_COOLDOWN = 5;
const COOLDOWN_SECONDS = 30;

const HIGHLIGHTS = [
  { title: "Single sign-on session control", detail: "One active login per user, enforced server-side." },
  { title: "Multi-location access", detail: "Operating Unit → Organization scoped permissions." },
  { title: "Full audit trail", detail: "Every change tracked, every session accountable." },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (cooldownRef.current) clearInterval(cooldownRef.current);
  }, []);

  function startCooldown() {
    setCooldownRemaining(COOLDOWN_SECONDS);
    cooldownRef.current = setInterval(() => {
      setCooldownRemaining((s) => {
        if (s <= 1) {
          if (cooldownRef.current) clearInterval(cooldownRef.current);
          setFailedAttempts(0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const result = validate(loginSchema, { userName, password });
    if (result.fieldErrors) {
      setFieldErrors(result.fieldErrors);
      return;
    }
    setFieldErrors({});
    if (cooldownRemaining > 0) return;

    setSubmitting(true);
    try {
      await login(result.data.userName, result.data.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to sign in. Please try again.");
      const next = failedAttempts + 1;
      setFailedAttempts(next);
      if (next >= MAX_ATTEMPTS_BEFORE_COOLDOWN) startCooldown();
    } finally {
      setSubmitting(false);
    }
  }

  const isLocked = cooldownRemaining > 0;

  return (
    <div className="min-h-screen flex bg-bg">
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-sidebar text-white flex-col justify-between p-12">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-accent/30 blur-[120px]" />
          <div className="absolute bottom-[-120px] right-[-80px] w-[380px] h-[380px] rounded-full bg-gold/20 blur-[130px]" />
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center font-bold text-white text-sm">
            J
          </div>
          <span className="font-display text-lg font-semibold tracking-wide">Janatics</span>
        </div>

        <div className="relative z-10">
          <h1 className="font-display text-[42px] leading-[1.1] font-semibold mb-4">
            Identity &amp; access,
            <br />
            engineered for scale.
          </h1>
          <p className="text-white/60 text-sm max-w-sm mb-10">
            The control plane behind every role, module, and location across your organization.
          </p>

          <div className="space-y-5">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                <div>
                  <div className="text-sm font-semibold">{h.title}</div>
                  <div className="text-xs text-white/50 mt-0.5">{h.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-[11px] text-white/30">
          © {new Date().getFullYear()} Janatics · Admin Portal
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-[380px]">
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-white text-sm">
              J
            </div>
            <span className="font-display text-base font-semibold text-ink">Janatics Admin</span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-ink mb-1">Welcome back</h2>
          <p className="text-sm text-muted mb-8">Sign in to continue to your admin console.</p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="userName" className="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">
              Login Name
            </label>
            <input
              id="userName"
              autoFocus
              autoComplete="username"
              disabled={isLocked}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              aria-invalid={!!fieldErrors.userName}
              aria-describedby={fieldErrors.userName ? "userName-error" : undefined}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-line bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent disabled:opacity-50 transition-shadow"
            />
            {fieldErrors.userName && (
              <span id="userName-error" className="text-[11px] text-rose-600 mt-1 block">{fieldErrors.userName}</span>
            )}

            <label htmlFor="password" className="block text-xs font-semibold text-muted uppercase tracking-wide mt-4 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                disabled={isLocked}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!fieldErrors.password}
                aria-describedby={fieldErrors.password ? "password-error" : undefined}
                className="w-full px-3.5 py-2.5 pr-16 text-sm rounded-lg border border-line bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent disabled:opacity-50 transition-shadow"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                tabIndex={-1}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-muted hover:text-ink/80"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {fieldErrors.password && (
              <span id="password-error" className="text-[11px] text-rose-600 mt-1 block">{fieldErrors.password}</span>
            )}

            <button
              type="submit"
              disabled={submitting || isLocked}
              className="w-full mt-6 py-2.5 bg-accent hover:bg-accent-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-lg transition-colors"
            >
              {isLocked ? `Try again in ${cooldownRemaining}s` : submitting ? "Signing in…" : "Sign in"}
            </button>

            {error && !isLocked && (
              <div role="alert" className="mt-4 bg-rose-500/10 text-rose-700 text-sm px-3 py-2.5 rounded-lg">
                {error}
              </div>
            )}
            {isLocked && (
              <div role="alert" className="mt-4 bg-amber-500/10 text-amber-700 text-sm px-3 py-2.5 rounded-lg">
                Too many attempts. Please wait before trying again.
              </div>
            )}
          </form>

          <p className="text-[11px] text-muted text-center mt-8">
            Protected by session-locked single sign-in. Contact your administrator for access.
          </p>
        </div>
      </div>
    </div>
  );
}

import { Activity, ArrowLeft, Lock } from "lucide-react";
import { Link } from "react-router-dom";

interface AuthPlaceholderPageProps {
  mode: "login" | "signup";
}

export function AuthPlaceholderPage({ mode }: AuthPlaceholderPageProps) {
  const isLogin = mode === "login";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-slate-100">
      <div className="w-full max-w-md rounded-lg border border-borderSubtle bg-surface p-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Activity className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold">TraceAI</span>
          </Link>
          <span className="rounded bg-elevated px-2 py-0.5 font-mono text-[11px] text-sky-300">
            Phase 2
          </span>
        </div>

        <div className="mt-6 flex items-center gap-2 text-slate-200">
          <Lock className="h-4 w-4 text-sky-400" />
          <h1 className="text-lg font-semibold">
            {isLogin ? "Sign in to TraceAI" : "Create your TraceAI account"}
          </h1>
        </div>

        <p className="mt-2 text-sm text-slate-400 leading-relaxed">
          Authentication endpoints (<code className="font-mono text-xs text-slate-300">POST /api/auth/register</code>,{" "}
          <code className="font-mono text-xs text-slate-300">POST /api/auth/login</code>, password hashing, and JWT sessions)
          are scheduled for <strong>Phase 2</strong>.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            to="/app"
            className="inline-flex w-full items-center justify-center rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
          >
            Enter Phase 1 Workspace
          </Link>
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-borderSubtle bg-elevated px-4 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Landing Page</span>
          </Link>
        </div>
      </div>
    </div>
  );
}


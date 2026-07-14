import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { AuthCredentials } from "../api/authApi";

interface AuthFormProps {
  mode: "login" | "signup";
  error: string;
  loading: boolean;
  onSubmit: (credentials: AuthCredentials) => Promise<void>;
}

function AuthForm({ mode, error, loading, onSubmit }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const isLogin = mode === "login";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      setConfirmError("Passwords do not match.");
      return;
    }

    setConfirmError("");
    await onSubmit({ email, password });
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200/70 sm:p-10">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-xl font-bold text-white">
          T
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isLogin ? "Sign in to manage your tasks" : "Start organizing your work today"}
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            minLength={8}
            required
          />
        </label>

        {!isLogin && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Confirm password</span>
            <input
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter your password again"
              minLength={8}
              required
            />
          </label>
        )}

        {(error || confirmError) && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
            {confirmError || error}
          </p>
        )}

        <button
          className="w-full rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          {loading ? "Please wait..." : isLogin ? "Login" : "Sign up"}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <Link className="font-semibold text-brand-600 hover:text-brand-700" to={isLogin ? "/signup" : "/login"}>
          {isLogin ? "Sign up" : "Login"}
        </Link>
      </p>
    </div>
  );
}

export default AuthForm;

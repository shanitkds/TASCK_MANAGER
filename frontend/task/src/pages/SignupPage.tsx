import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authApi, { type AuthCredentials } from "../api/authApi";
import AuthForm from "../components/AuthForm";

function SignupPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (credentials: AuthCredentials) => {
    setError("");
    setLoading(true);

    try {
      await authApi.signup(credentials);
      navigate("/login");
    } catch (requestError) {
      const data = axios.isAxiosError(requestError) ? requestError.response?.data : undefined;
      setError(data?.detail || data?.email?.[0] || data?.password?.[0] || "Unable to sign up.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-slate-100 px-4 py-10">
      <AuthForm mode="signup" error={error} loading={loading} onSubmit={handleSignup} />
    </main>
  );
}

export default SignupPage;

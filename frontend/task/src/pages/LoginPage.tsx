import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import authApi, { type AuthCredentials } from "../api/authApi";
import AuthForm from "../components/AuthForm";

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (credentials: AuthCredentials) => {
    setError("");
    setLoading(true);

    try {
      await authApi.login(credentials);
      navigate("/home");
    } catch (requestError) {
      setError(
        axios.isAxiosError(requestError)
          ? requestError.response?.data?.detail || "Unable to login."
          : "Unable to login.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-white to-slate-100 px-4 py-10">
      <AuthForm mode="login" error={error} loading={loading} onSubmit={handleLogin} />
    </main>
  );
}

export default LoginPage;

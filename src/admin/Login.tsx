import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, User, ArrowLeft } from "lucide-react";
import { Logo } from "../components/Logo";

export function AdminLogin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple authentication (in production, this would be handled by a backend)
    if (credentials.username === "admin" && credentials.password === "admin123") {
      localStorage.setItem("isAdminAuthenticated", "true");
      navigate("/admin/productos-venta");
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#1a1a1a] hover:text-[#f9ba4a] transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al sitio web</span>
        </Link>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <Logo className="h-16 w-auto mx-auto" />
          </div>
          <h1 className="text-[#1a1a1a]">Panel de Administración</h1>
        </div>

        {/* Login Form */}
        <div className="bg-white border-2 border-[#f9ba4a] p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border-2 border-red-500 text-red-800 p-3 text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="username" className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-[#f9ba4a]" />
                Usuario
              </label>
              <input
                type="text"
                id="username"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials((prev) => ({ ...prev, username: e.target.value }))
                }
                required
                className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                placeholder="admin"
              />
            </div>

            <div>
              <label htmlFor="password" className="flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4 text-[#f9ba4a]" />
                Contraseña
              </label>
              <input
                type="password"
                id="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials((prev) => ({ ...prev, password: e.target.value }))
                }
                required
                className="w-full px-4 py-3 border-2 border-border focus:border-[#f9ba4a] rounded-sm outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#f9ba4a] hover:bg-[#e5a935] text-[#1a1a1a] py-3 px-6 border-2 border-[#1a1a1a] transition-colors"
            >
              Ingresar
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Credenciales demo: admin / admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
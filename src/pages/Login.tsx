
import { useState } from "react";
import type { FormEvent } from "react";

import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import { login } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // INICIAR SESION
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setCargando(true);

    try {
      const response = await login(usuario, password);

      if (response.success && response.token && response.user) {
        // GUARDAR SESION
        localStorage.setItem("auth", "true");
        localStorage.setItem("token", response.token);
        localStorage.setItem(
          "user",
          JSON.stringify(response.user)
        );

        // REDIRECCION SEGUN ROL
        if (response.user.rol === "Administrador") {
          navigate("/admin");
        } else {
          navigate("/catalogo");
        }

      } else {
        setError(
          response.message || "Usuario o contraseña incorrectos"
        );
      }

    } catch {
      setError("Error al iniciar sesión");
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="contenedor">

      {/* SEO */}
      <Helmet>
        <title>Iniciar sesión | TechStore</title>

        <meta
          name="description"
          content="Inicia sesión en TechStore para acceder a las funciones disponibles según tu rol."
        />

        <meta
          name="robots"
          content="noindex, nofollow"
        />
      </Helmet>

      <div className="page-header">
        <h1>Iniciar sesión</h1>

        <p>
          Ingresa tus credenciales para acceder al sistema.
        </p>
      </div>

      <form
        className="formulario"
        onSubmit={handleSubmit}
      >
        <label htmlFor="usuario">
          Usuario
        </label>

        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Ingresa tu usuario"
          required
        />

        <label htmlFor="password">
          Contraseña
        </label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingresa tu contraseña"
          required
        />

        {error && (
          <p className="mensaje-error" role="alert">
            {error}
          </p>
        )}

        <button
          className="btn-primary"
          type="submit"
          disabled={cargando}
        >
          {cargando ? "Ingresando..." : "Iniciar sesión"}
        </button>
      </form>

    </main>
  );
}

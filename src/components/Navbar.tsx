
import { useState } from "react";
import {
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  isAuthenticated,
  logout,
  getUser
} from "../utils/auth";

// COMPONENTE DE NAVEGACION
export default function Navbar() {
  const navigate = useNavigate();

  const [menuAbierto, setMenuAbierto] = useState(false);

  const autenticado = isAuthenticated();
  const user = getUser();

  // FUNCION PARA CERRAR SESION
  const handleLogout = () => {
    logout();
    setMenuAbierto(false);
    navigate("/login");
  };

  // CIERRA EL MENU EN MOVIL
  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  const enlaceActivo = ({ isActive }: { isActive: boolean }) =>
    isActive ? "nav-link activo" : "nav-link";

  return (
    <>
      {/* BARRA SUPERIOR SOLO EN MOVIL */}
      <div className="mobile-header">
        <span className="mobile-logo">TechStore</span>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir o cerrar menú"
          aria-expanded={menuAbierto}
        >
          ☰
        </button>
      </div>

      {/* FONDO PARA CERRAR MENU EN MOVIL */}
      {menuAbierto && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={cerrarMenu}
          aria-label="Cerrar menú"
        />
      )}

      {/* MENU LATERAL */}
      <aside
        className={`sidebar ${menuAbierto ? "sidebar-open" : ""}`}
      >
        <div className="sidebar-logo">
          <div className="logo-icon">T</div>

          <div>
            <h2>TechStore</h2>
            <span>Catálogo tecnológico</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENÚ PRINCIPAL</p>

          <nav aria-label="Navegación principal">
            <NavLink
              to="/"
              end
              className={enlaceActivo}
              onClick={cerrarMenu}
            >
              <span className="nav-icon">⌂</span>
              Inicio
            </NavLink>

            <NavLink
              to="/catalogo"
              className={enlaceActivo}
              onClick={cerrarMenu}
            >
              <span className="nav-icon">▦</span>
              Catálogo
            </NavLink>

            {autenticado && user?.rol === "Administrador" && (
              <NavLink
                to="/admin"
                className={enlaceActivo}
                onClick={cerrarMenu}
              >
                <span className="nav-icon">⚙</span>
                Administración
              </NavLink>
            )}
          </nav>
        </div>

        <div className="sidebar-bottom">

          {autenticado && user ? (
            <>
              <div className="sidebar-user">
                <div className="user-avatar">
                  {user.usuario.charAt(0).toUpperCase()}
                </div>

                <div>
                  <strong>{user.usuario}</strong>
                  <span>{user.rol}</span>
                </div>
              </div>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className={enlaceActivo}
              onClick={cerrarMenu}
            >
              Iniciar sesión
            </NavLink>
          )}

          <p className="sidebar-footer">
            © 2026 TechStore
          </p>
        </div>
      </aside>
    </>
  );
}

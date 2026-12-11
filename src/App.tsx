
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        {/* MENU LATERAL */}
        <Navbar />

        {/* CONTENIDO PRINCIPAL */}
        <div className="app-content">
          <Routes>

            {/* RUTAS PUBLICAS */}
            <Route path="/" element={<Home />} />

            <Route
              path="/catalogo"
              element={<Catalogo />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            {/* RUTA PRIVADA PARA ADMINISTRADOR */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly={true}>
                  <Admin />
                </ProtectedRoute>
              }
            />

            {/* PAGINA NO ENCONTRADA */}
            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

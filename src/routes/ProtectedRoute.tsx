
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

// FUNCIONES DE AUTENTICACION
import {
  isAuthenticated,
  getUser
} from "../utils/auth";

interface Props {
  children: ReactNode;
  adminOnly?: boolean;
}

// VERIFICA SI EL USUARIO ESTA AUTENTICADO
export default function ProtectedRoute({
  children,
  adminOnly = false
}: Props) {

  // SI NO ESTA AUTENTICADO, REDIRIGE AL LOGIN
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  // OBTIENE EL USUARIO AUTENTICADO
  const user = getUser();

  // VERIFICA EL ROL PARA ADMINISTRACION
  if (adminOnly && user?.rol !== "Administrador") {
    return <Navigate to="/catalogo" replace />;
  }

  // PERMITE ACCEDER AL COMPONENTE
  return <>{children}</>;
}

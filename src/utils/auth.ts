
import type { User } from "../types/auth";

// FUNCION QUE VERIFICA SI EL USUARIO ESTA AUTENTICADO
export function isAuthenticated(): boolean {
  const auth = localStorage.getItem("auth");
  const token = localStorage.getItem("token");

  return auth === "true" && Boolean(token);
}

// FUNCION PARA CERRAR SESION
export function logout(): void {
  localStorage.removeItem("auth");
  localStorage.removeItem("user");
  localStorage.removeItem("token");
}

// FUNCION QUE OBTIENE EL USUARIO GUARDADO
export function getUser(): User | null {
  const user = localStorage.getItem("user");

  if (!user) return null;

  try {
    return JSON.parse(user) as User;
  } catch {
    return null;
  }
}

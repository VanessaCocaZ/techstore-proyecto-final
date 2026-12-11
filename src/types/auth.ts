// ESTRUCTURA DE UN USUARIO AUTENTICADO
export interface User {
  id: number;
  usuario: string;
  rol: "Administrador" | "Colaborador" | "Invitado";
}

// INTERFACE QUE DEFINE LA RESPUESTA DEL LOGIN
export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: User;
}
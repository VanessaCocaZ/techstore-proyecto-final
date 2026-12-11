
// LOGICA PARA CONECTARSE AL BACKEND Y REALIZAR EL LOGIN

import axios from "axios";
import type { LoginResponse } from "../types/auth";

// INSTANCIA DE AXIOS
const API = axios.create({
  baseURL: "https://libreriamanitas.com/apilogin",
  headers: {
    "Content-Type": "application/json"
  }
});

// INTERCEPTOR PARA ENVIAR JWT AUTOMATICAMENTE
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// FUNCION ASINCRONA LOGIN
export async function login(
  usuario: string,
  password: string
): Promise<LoginResponse> {
  try {
    const response = await API.post<LoginResponse>(
      "/login.php",
      {
        usuario,
        password
      }
    );

    return response.data;
  } catch {
    return {
      success: false,
      message: "Error de conexión o autenticación"
    };
  }
}

// FUNCION PARA VERIFICAR EL TOKEN JWT
export async function verificarToken(): Promise<boolean> {
  const token = localStorage.getItem("token");

  if (!token) {
    return false;
  }

  try {
    const response = await API.get("/verify.php");

    console.log("Respuesta verify.php:", response.data);

    return response.data.success === true;

  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error(
        "Error verify.php:",
        error.response?.status,
        error.response?.data
      );
    }

    return false;
  }
}

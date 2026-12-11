
import axios from "axios";
import type { Producto, ProductoNuevo } from "../types/product";

// URL DE LA API DE PRODUCTOS
const API_URL =
  "https://6b1ae4019db001fe3a8a019d.mockapi.io/api/v1/productos";

// GET - OBTENER TODOS LOS PRODUCTOS
export const getProductos = async (): Promise<Producto[]> => {
  const response = await axios.get<Producto[]>(API_URL);
  return response.data;
};

// GET - OBTENER UN PRODUCTO POR ID
export const getProductoById = async (
  id: string
): Promise<Producto> => {
  const response = await axios.get<Producto>(
    `${API_URL}/${id}`
  );
  return response.data;
};

// POST - CREAR PRODUCTO
export const crearProducto = async (
  producto: ProductoNuevo
): Promise<Producto> => {
  const response = await axios.post<Producto>(
    API_URL,
    producto
  );
  return response.data;
};

// PUT - ACTUALIZAR PRODUCTO
export const actualizarProducto = async (
  id: string,
  producto: ProductoNuevo
): Promise<Producto> => {
  const response = await axios.put<Producto>(
    `${API_URL}/${id}`,
    producto
  );
  return response.data;
};

// DELETE - ELIMINAR PRODUCTO
export const eliminarProducto = async (
  id: string
): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

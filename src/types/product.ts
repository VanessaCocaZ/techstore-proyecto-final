
// ESTRUCTURA DE UN PRODUCTO
export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  marca: string;
  imagen: string;
  stock: number;
}

// PRODUCTO NUEVO SIN ID
// MOCKAPI GENERA EL ID AUTOMATICAMENTE
export type ProductoNuevo = Omit<Producto, "id">;

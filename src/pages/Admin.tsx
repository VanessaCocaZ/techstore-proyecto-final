
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import type {
  Producto,
  ProductoNuevo
} from "../types/product";

import {
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from "../services/productService";

import ProductForm from "../components/ProductForm";

export default function Admin() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);

  // OBTIENE LOS PRODUCTOS
  const cargarProductos = async () => {
    try {
      setError("");
      const data = await getProductos();
      setProductos(data);
    } catch {
      setError("Error al cargar los productos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarProductos();
  }, []);

  // GUARDA UN PRODUCTO NUEVO O ACTUALIZADO
  const guardarProducto = async (datos: ProductoNuevo) => {
    setError("");
    setMensaje("");

    try {
      if (editando) {
        await actualizarProducto(editando.id, datos);
        setMensaje("Producto actualizado correctamente");
      } else {
        await crearProducto(datos);
        setMensaje("Producto registrado correctamente");
      }

      setEditando(null);
      setMostrarFormulario(false);
      await cargarProductos();

    } catch {
      setError("No se pudo guardar el producto");
      throw new Error("Error al guardar producto");
    }
  };

  // ELIMINA UN PRODUCTO
  const borrarProducto = async (id: string) => {
    if (!window.confirm("¿Eliminar este producto?")) {
      return;
    }

    setError("");
    setMensaje("");

    try {
      await eliminarProducto(id);
      setMensaje("Producto eliminado correctamente");
      await cargarProductos();
    } catch {
      setError("No se pudo eliminar el producto");
    }
  };

  // ESTADISTICAS
  const totalProductos = productos.length;

  const totalCategorias = new Set(
    productos.map((producto) => producto.categoria)
  ).size;

  const productosAgotados = productos.filter(
    (producto) => producto.stock === 0
  ).length;

  return (
    <main className="contenedor">

      {/* SEO */}
      <Helmet>
        <title>Administración | TechStore</title>

        <meta
          name="description"
          content="Panel de administración de TechStore para gestionar productos tecnológicos."
        />

        <meta
          name="robots"
          content="noindex, nofollow"
        />
      </Helmet>

      {/* ENCABEZADO */}
      <div className="admin-header">
        <div className="page-header">
          <h1>Administración de productos</h1>

          <p>
            Gestiona los productos de nuestro catálogo.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            setEditando(null);
            setMostrarFormulario(true);
            setMensaje("");
          }}
        >
          + Nuevo producto
        </button>
      </div>

      {/* TARJETAS DE RESUMEN */}
      <div className="admin-resumen">
        <div className="resumen-card">
          <span>Total de productos</span>
          <strong>{totalProductos}</strong>
        </div>

        <div className="resumen-card">
          <span>Categorías</span>
          <strong>{totalCategorias}</strong>
        </div>

        <div className="resumen-card">
          <span>Productos agotados</span>
          <strong>{productosAgotados}</strong>
        </div>
      </div>

      {/* MENSAJES */}
      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      {mensaje && (
        <p role="status" className="stock-disponible">
          {mensaje}
        </p>
      )}

      {/* FORMULARIO */}
      {mostrarFormulario && (
        <ProductForm
          producto={editando}
          onGuardar={guardarProducto}
          onCancelar={() => {
            setEditando(null);
            setMostrarFormulario(false);
          }}
        />
      )}

      {/* TABLA DE PRODUCTOS */}
      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla-productos">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>

                  <td>{producto.categoria}</td>

                  <td>
                    Bs {producto.precio.toLocaleString("es-BO")}
                  </td>

                  <td>{producto.stock}</td>

                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => {
                        setEditando(producto);
                        setMostrarFormulario(true);
                        setMensaje("");
                      }}
                    >
                      Editar
                    </button>

                    {" "}

                    <button
                      className="btn-danger"
                      onClick={() => borrarProducto(producto.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </main>
  );
}

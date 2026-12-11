
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import type {
  Producto,
  ProductoNuevo
} from "../types/product";

interface Props {
  producto: Producto | null;
  onGuardar: (datos: ProductoNuevo) => Promise<void>;
  onCancelar: () => void;
}

const productoVacio: ProductoNuevo = {
  nombre: "",
  descripcion: "",
  precio: 0,
  categoria: "Laptops",
  marca: "",
  imagen: "",
  stock: 1
};

export default function ProductForm({
  producto,
  onGuardar,
  onCancelar
}: Props) {

  const [datos, setDatos] = useState<ProductoNuevo>(
    productoVacio
  );

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  // CARGA LOS DATOS DEL PRODUCTO A EDITAR
  useEffect(() => {
    if (producto) {
      setDatos({
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio,
        categoria: producto.categoria,
        marca: producto.marca,
        imagen: producto.imagen,
        stock: producto.stock
      });
    } else {
      setDatos({ ...productoVacio });
    }

    setError("");
  }, [producto]);

  // ACTUALIZA LOS CAMPOS DEL FORMULARIO
  const cambiarCampo = (
    campo: keyof ProductoNuevo,
    valor: string | number
  ) => {
    setDatos((anterior) => ({
      ...anterior,
      [campo]: valor
    }));
  };

  // VALIDA LOS DATOS ANTES DE GUARDAR
  const validarProducto = (): string => {

    if (datos.nombre.trim().length < 3) {
      return "El nombre debe tener al menos 3 caracteres";
    }

    if (datos.descripcion.trim().length < 10) {
      return "La descripción debe tener al menos 10 caracteres";
    }

    if (!Number.isFinite(datos.precio) || datos.precio <= 0) {
      return "El precio debe ser mayor a 0";
    }

    if (!datos.categoria.trim()) {
      return "Debe seleccionar una categoría";
    }

    if (datos.marca.trim().length < 2) {
      return "La marca debe tener al menos 2 caracteres";
    }

    try {
      const url = new URL(datos.imagen);

      if (!["http:", "https:"].includes(url.protocol)) {
        return "Ingrese una URL de imagen válida";
      }
    } catch {
      return "Ingrese una URL de imagen válida";
    }

    if (!Number.isInteger(datos.stock) || datos.stock < 1) {
      return "El stock debe ser un número entero mayor a 0";
    }

    return "";
  };

  // ENVIA EL FORMULARIO
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const mensajeError = validarProducto();

    if (mensajeError) {
      setError(mensajeError);
      return;
    }

    setGuardando(true);

    try {
      await onGuardar({
        ...datos,
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
        marca: datos.marca.trim(),
        imagen: datos.imagen.trim()
      });
    } catch {
      setError("No se pudo guardar el producto");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>
        {producto ? "Editar producto" : "Nuevo producto"}
      </h2>

      <label htmlFor="nombre">Nombre</label>
      <input
        id="nombre"
        type="text"
        minLength={3}
        value={datos.nombre}
        onChange={(e) =>
          cambiarCampo("nombre", e.target.value)
        }
        required
      />

      <label htmlFor="descripcion">Descripción</label>
      <textarea
        id="descripcion"
        minLength={10}
        value={datos.descripcion}
        onChange={(e) =>
          cambiarCampo("descripcion", e.target.value)
        }
        required
      />

      <label htmlFor="precio">Precio (Bs)</label>
      <input
        id="precio"
        type="number"
        min="0.01"
        step="0.01"
        value={datos.precio}
        onChange={(e) =>
          cambiarCampo("precio", Number(e.target.value))
        }
        required
      />

      <label htmlFor="categoria">Categoría</label>
      <select
        id="categoria"
        value={datos.categoria}
        onChange={(e) =>
          cambiarCampo("categoria", e.target.value)
        }
        required
      >
        <option value="Laptops">Laptops</option>
        <option value="Celulares">Celulares</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Monitores">Monitores</option>
      </select>

      <label htmlFor="marca">Marca</label>
      <input
        id="marca"
        type="text"
        minLength={2}
        value={datos.marca}
        onChange={(e) =>
          cambiarCampo("marca", e.target.value)
        }
        required
      />

      <label htmlFor="imagen">URL de imagen</label>
      <input
        id="imagen"
        type="url"
        value={datos.imagen}
        onChange={(e) =>
          cambiarCampo("imagen", e.target.value)
        }
        required
      />

      <label htmlFor="stock">Stock</label>
      <input
        id="stock"
        type="number"
        min="1"
        step="1"
        value={datos.stock}
        onChange={(e) =>
          cambiarCampo("stock", Number(e.target.value))
        }
        required
      />

      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={guardando}>
        {guardando ? "Guardando..." : "Guardar producto"}
      </button>

      <button
        type="button"
        onClick={onCancelar}
        disabled={guardando}
      >
        Cancelar
      </button>
    </form>
  );
}

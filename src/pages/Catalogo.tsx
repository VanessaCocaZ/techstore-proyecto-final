
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import type { Producto } from "../types/product";
import { getProductos } from "../services/productService";

import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";

export default function Catalogo() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // OBTIENE LOS PRODUCTOS DESDE MOCKAPI
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const data = await getProductos();
        setProductos(data);
      } catch {
        setError("No se pudieron cargar los productos");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  // FILTRA POR NOMBRE Y CATEGORIA
  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoria === "" || producto.categoria === categoria;

    return coincideNombre && coincideCategoria;
  });

  return (
    <main className="contenedor">

      {/* SEO */}
      <Helmet>
        <title>Catálogo de productos | TechStore</title>

        <meta
          name="description"
          content="Consulta laptops, celulares, monitores y accesorios. Busca productos tecnológicos y filtra por categoría."
        />

        <meta
          property="og:title"
          content="Catálogo | TechStore"
        />

        <meta
          property="og:description"
          content="Explora nuestro catálogo de productos tecnológicos."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      {/* ENCABEZADO */}
      <header className="page-header">
        <h1>Catálogo de productos</h1>

        <p>
          Explora nuestra selección de productos tecnológicos.
        </p>
      </header>

      {/* BUSQUEDA Y FILTROS */}
      <ProductFilters
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        categoria={categoria}
        setCategoria={setCategoria}
      />

      {/* ESTADOS */}
      {cargando && <p>Cargando productos...</p>}

      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      {/* PRODUCTOS */}
      {!cargando && !error && (
        <>
          <p className="resultados">
            Productos encontrados: {productosFiltrados.length}
          </p>

          {productosFiltrados.length === 0 ? (
            <p>
              No se encontraron productos con esos filtros.
            </p>
          ) : (
            <div className="productos-grid">
              {productosFiltrados.map((producto) => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                />
              ))}
            </div>
          )}
        </>
      )}

    </main>
  );
}

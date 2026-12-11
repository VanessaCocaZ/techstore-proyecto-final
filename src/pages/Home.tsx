
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <main className="contenedor">

      {/* SEO */}
      <Helmet>
        <title>Inicio | TechStore</title>

        <meta
          name="description"
          content="Explora TechStore, un catálogo de productos tecnológicos con laptops, celulares, monitores y accesorios."
        />

        <meta
          property="og:title"
          content="TechStore - Inicio"
        />

        <meta
          property="og:description"
          content="Descubre productos tecnológicos en nuestro catálogo."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      {/* BANNER PRINCIPAL */}
      <section className="hero">
        <h1>Descubre la mejor tecnología</h1>

        <p>
          Explora nuestro catálogo de laptops,
          celulares, accesorios y monitores.
          Encuentra productos tecnológicos
          para tus necesidades.
        </p>

        <Link to="/catalogo" className="btn-primary">
          Explorar catálogo
        </Link>
      </section>

      {/* SECCIONES INFORMATIVAS */}
      <div className="home-secciones">

        <section className="home-card">
          <h2>Productos tecnológicos</h2>

          <p>
            Consulta las características,
            marcas, precios y disponibilidad
            de nuestros productos.
          </p>
        </section>

        <section className="home-card">
          <h2>Variedad de categorías</h2>

          <p>
            Explora laptops, celulares,
            accesorios y monitores
            desde un solo lugar.
          </p>
        </section>

        <section className="home-card">
          <h2>Catálogo actualizado</h2>

          <p>
            Nuestro catálogo permite consultar
            productos y conocer su disponibilidad.
            Los administradores pueden gestionar
            los registros.
          </p>
        </section>

      </div>
    </main>
  );
}

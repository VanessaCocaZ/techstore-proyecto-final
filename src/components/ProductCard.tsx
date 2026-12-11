
import type { Producto } from "../types/product";

interface Props {
  producto: Producto;
}

export default function ProductCard({ producto }: Props) {
  return (
    <article className="producto-card">

      {/* IMAGEN DEL PRODUCTO */}
      <img
        src={producto.imagen}
        alt={producto.nombre}
        loading="lazy"
      />

      {/* CATEGORIA */}
      <p>
        <span className="categoria-badge">
          {producto.categoria}
        </span>
      </p>

      {/* NOMBRE */}
      <h3>{producto.nombre}</h3>

      {/* DESCRIPCION */}
      <p className="producto-descripcion">
        {producto.descripcion}
      </p>

      {/* PRECIO */}
      <p className="producto-precio">
        Bs {producto.precio.toLocaleString("es-BO")}
      </p>

      {/* INFORMACION ADICIONAL */}
      <div className="producto-detalles">
        <p>
          <strong>Marca:</strong> {producto.marca}
        </p>

        <p>
          <strong>Stock:</strong> {producto.stock}
        </p>
      </div>

    </article>
  );
}

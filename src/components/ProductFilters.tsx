
interface Props {
  busqueda: string;
  setBusqueda: (valor: string) => void;
  categoria: string;
  setCategoria: (valor: string) => void;
}

export default function ProductFilters({
  busqueda,
  setBusqueda,
  categoria,
  setCategoria
}: Props) {
  return (
    <div className="filtros">
      <input
        type="search"
        placeholder="Buscar producto..."
        aria-label="Buscar producto"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <select
        aria-label="Filtrar por categoría"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      >
        <option value="">Todas las categorías</option>
        <option value="Laptops">Laptops</option>
        <option value="Celulares">Celulares</option>
        <option value="Accesorios">Accesorios</option>
        <option value="Monitores">Monitores</option>
      </select>
    </div>
  );
}

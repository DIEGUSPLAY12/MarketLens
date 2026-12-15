import type { ChangeEvent } from "react";
import type { FiltrosProductos as ValoresFiltros } from "@/lib/filtros";

type Props = {
  filtros: ValoresFiltros;
  busqueda: string;
  categorias: string[];
  onCambiarFiltros: (filtros: ValoresFiltros) => void;
  onCambiarBusqueda: (busqueda: string) => void;
  onLimpiar: () => void;
};

// Formulario controlado: los valores y los cambios los gestiona el padre
export default function FiltrosProductos({
  filtros,
  busqueda,
  categorias,
  onCambiarFiltros,
  onCambiarBusqueda,
  onLimpiar,
}: Props) {
  const manejarCambio =
    (campo: keyof ValoresFiltros) =>
    (evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      onCambiarFiltros({ ...filtros, [campo]: evento.target.value });

  return (
    <form className="filtros" onSubmit={(evento) => evento.preventDefault()}>
      <div className="filtro">
        <label htmlFor="busqueda">Buscar por nombre</label>
        <input
          id="busqueda"
          type="text"
          value={busqueda}
          onChange={(evento) => onCambiarBusqueda(evento.target.value)}
        />
      </div>
      <div className="filtro">
        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          value={filtros.categoria}
          onChange={manejarCambio("categoria")}
        >
          <option value="">Todas</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>
      <div className="filtro">
        <label htmlFor="precio-min">Precio mínimo</label>
        <input
          id="precio-min"
          type="number"
          min="0"
          value={filtros.precioMin}
          onChange={manejarCambio("precioMin")}
        />
      </div>
      <div className="filtro">
        <label htmlFor="precio-max">Precio máximo</label>
        <input
          id="precio-max"
          type="number"
          min="0"
          value={filtros.precioMax}
          onChange={manejarCambio("precioMax")}
        />
      </div>
      <button type="button" onClick={onLimpiar}>
        Limpiar filtros
      </button>
    </form>
  );
}

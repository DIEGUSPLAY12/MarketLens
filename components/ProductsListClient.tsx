"use client";

import { useMemo, useState } from "react";
import FiltrosProductos from "./FiltrosProductos";
import TarjetaProducto from "./TarjetaProducto";
import { FILTROS_VACIOS } from "@/lib/constants";
import { filterProducts } from "@/lib/filtros";
import type { FiltrosProductos as ValoresFiltros } from "@/lib/filtros";
import type { Product } from "@/lib/tipos";

type Props = { productosIniciales: Product[] };

// Lista de productos con filtros y búsqueda aplicados en el cliente
export default function ProductsListClient({ productosIniciales }: Props) {
  const [filtros, setFiltros] = useState<ValoresFiltros>(FILTROS_VACIOS);
  const [busqueda, setBusqueda] = useState("");

  const filteredProducts = useMemo(
    () => filterProducts(productosIniciales, filtros, busqueda),
    [productosIniciales, filtros, busqueda],
  );

  const listaCategorias = useMemo(
    () =>
      [...new Set(productosIniciales.map((producto) => producto.category))].sort(),
    [productosIniciales],
  );

  function limpiarFiltros() {
    setFiltros(FILTROS_VACIOS);
    setBusqueda("");
  }

  return (
    <>
      <FiltrosProductos
        filtros={filtros}
        busqueda={busqueda}
        categorias={listaCategorias}
        onCambiarFiltros={setFiltros}
        onCambiarBusqueda={setBusqueda}
        onLimpiar={limpiarFiltros}
      />
      <p>
        Mostrando {filteredProducts.length} de {productosIniciales.length}{" "}
        productos
      </p>
      {filteredProducts.length === 0 ? (
        <p>No se encontraron productos con esos filtros.</p>
      ) : (
        <section className="lista-productos">
          {filteredProducts.map((producto) => (
            <TarjetaProducto key={producto.id} producto={producto} />
          ))}
        </section>
      )}
    </>
  );
}

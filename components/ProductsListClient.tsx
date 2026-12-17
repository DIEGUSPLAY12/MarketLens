"use client";

import { useEffect, useMemo, useState } from "react";
import FiltrosProductos from "./FiltrosProductos";
import TarjetaProducto from "./TarjetaProducto";
import { useAuth } from "@/context/AuthContext";
import { buscarProductos, eliminarProducto, getTextoError } from "@/lib/api";
import { FILTROS_VACIOS, RETRASO_BUSQUEDA_MS } from "@/lib/constants";
import { filterProducts } from "@/lib/filtros";
import type { FiltrosProductos as ValoresFiltros } from "@/lib/filtros";
import type { Product } from "@/lib/tipos";

type Props = { productosIniciales: Product[] };

// Lista de productos con filtros y búsqueda aplicados en el cliente
export default function ProductsListClient({ productosIniciales }: Props) {
  const { state } = useAuth();
  const [productosBase, setProductosBase] = useState(productosIniciales);
  const [idEliminando, setIdEliminando] = useState<number | null>(null);
  const [errorEliminacion, setErrorEliminacion] = useState("");
  const [filtros, setFiltros] = useState<ValoresFiltros>(FILTROS_VACIOS);
  const [busqueda, setBusqueda] = useState("");
  const [resultadosBusqueda, setResultadosBusqueda] = useState<Product[] | null>(
    null,
  );
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Busca en la API tras una pausa; "cancelado" evita aplicar respuestas antiguas
  useEffect(() => {
    const texto = busqueda.trim();
    if (texto === "") {
      return;
    }
    let cancelado = false;
    const temporizador = setTimeout(async () => {
      setCargando(true);
      setError(null);
      try {
        const resultados = await buscarProductos(texto);
        if (!cancelado) {
          setResultadosBusqueda(resultados);
        }
      } catch {
        if (!cancelado) {
          setError("No se pudo realizar la búsqueda. Inténtalo de nuevo.");
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    }, RETRASO_BUSQUEDA_MS);
    return () => {
      cancelado = true;
      clearTimeout(temporizador);
    };
  }, [busqueda]);

  const hayBusqueda = busqueda.trim() !== "";
  const listaBase = hayBusqueda
    ? (resultadosBusqueda ?? productosBase)
    : productosBase;

  const filteredProducts = useMemo(
    () => filterProducts(listaBase, filtros, busqueda),
    [listaBase, filtros, busqueda],
  );

  const listaCategorias = useMemo(
    () =>
      [...new Set(productosBase.map((producto) => producto.category))].sort(),
    [productosBase],
  );

  // Elimina el producto en la API y lo quita de las listas locales
  async function manejarEliminacion(id: number) {
    if (!state.token) {
      return;
    }
    setErrorEliminacion("");
    setIdEliminando(id);
    try {
      await eliminarProducto(id, state.token);
      const quitarProducto = (lista: Product[]) =>
        lista.filter((producto) => producto.id !== id);
      setProductosBase(quitarProducto);
      setResultadosBusqueda((lista) => lista && quitarProducto(lista));
    } catch (fallo) {
      setErrorEliminacion(getTextoError(fallo));
    } finally {
      setIdEliminando(null);
    }
  }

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
      {hayBusqueda && cargando && <p className="mensaje-carga">Cargando...</p>}
      {hayBusqueda && error && <p className="mensaje-error">{error}</p>}
      {errorEliminacion && <p className="mensaje-error">{errorEliminacion}</p>}
      <p className="contador-productos">
        Mostrando {filteredProducts.length} de {productosBase.length} productos
      </p>
      {filteredProducts.length === 0 ? (
        <p className="mensaje-vacio">No se encontraron productos con esos filtros.</p>
      ) : (
        <section className="lista-productos">
          {filteredProducts.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              puedeEliminar={state.isAuthenticated}
              eliminando={idEliminando === producto.id}
              onEliminar={manejarEliminacion}
            />
          ))}
        </section>
      )}
    </>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import FiltrosProductos from "./FiltrosProductos";
import TarjetaProducto from "./TarjetaProducto";
import { useAuth } from "@/context/AuthContext";
import { useProductosLocales } from "@/context/ProductosLocalesContext";
import {
  buscarProductos,
  eliminarProducto,
  getTextoError,
  obtenerProductos,
} from "@/lib/api";
import {
  FILTROS_VACIOS,
  LIMITE_PRODUCTOS,
  RETRASO_BUSQUEDA_MS,
} from "@/lib/constants";
import { filterProducts } from "@/lib/filtros";
import type { FiltrosProductos as ValoresFiltros } from "@/lib/filtros";
import type { Product } from "@/lib/tipos";

type Props = { productosIniciales: Product[] };

// Lista de productos con filtros y búsqueda aplicados en el cliente
export default function ProductsListClient({ productosIniciales }: Props) {
  const { state } = useAuth();
  const { aplicarCambios, registrarEliminacion } = useProductosLocales();
  const [productosBase, setProductosBase] = useState(productosIniciales);
  const [idEliminando, setIdEliminando] = useState<number | null>(null);
  const [errorEliminacion, setErrorEliminacion] = useState("");
  const [filtros, setFiltros] = useState<ValoresFiltros>(FILTROS_VACIOS);
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");
  const [resultadosBusqueda, setResultadosBusqueda] = useState<Product[] | null>(
    null,
  );
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  // Aplica el texto de búsqueda tras una pausa para no llamar a la API en cada tecla
  useEffect(() => {
    const temporizador = setTimeout(
      () => setBusquedaAplicada(busqueda.trim()),
      RETRASO_BUSQUEDA_MS,
    );
    return () => clearTimeout(temporizador);
  }, [busqueda]);

  // Pide la lista base a la API al cambiar la búsqueda o los filtros;
  // "cancelado" evita aplicar respuestas antiguas
  useEffect(() => {
    let cancelado = false;

    async function cargarLista() {
      setCargando(true);
      setError("");
      try {
        const productos = busquedaAplicada
          ? await buscarProductos(busquedaAplicada)
          : await obtenerProductos(LIMITE_PRODUCTOS);
        if (cancelado) {
          return;
        }
        if (busquedaAplicada) {
          setResultadosBusqueda(productos);
        } else {
          setProductosBase(productos);
        }
      } catch {
        if (!cancelado) {
          setError("No se pudieron cargar los productos. Inténtalo de nuevo.");
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    }

    cargarLista();
    return () => {
      cancelado = true;
    };
  }, [busquedaAplicada, filtros]);

  const hayBusqueda = busqueda.trim() !== "";
  const listaBase = hayBusqueda
    ? (resultadosBusqueda ?? productosBase)
    : productosBase;

  const filteredProducts = useMemo(
    () => filterProducts(aplicarCambios(listaBase), filtros, busqueda),
    [listaBase, filtros, busqueda, aplicarCambios],
  );

  const listaCategorias = useMemo(
    () =>
      [...new Set(productosBase.map((producto) => producto.category))].sort(),
    [productosBase],
  );

  const totalProductos = aplicarCambios(productosBase).length;

  // Elimina el producto en la API y lo registra como eliminado en la sesión
  async function manejarEliminacion(id: number) {
    if (!state.token) {
      return;
    }
    setErrorEliminacion("");
    setIdEliminando(id);
    try {
      await eliminarProducto(id, state.token);
      registrarEliminacion(id);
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
      {cargando && <p className="mensaje-carga">Cargando...</p>}
      {error && <p className="mensaje-error">{error}</p>}
      {errorEliminacion && <p className="mensaje-error">{errorEliminacion}</p>}
      <p className="contador-productos">
        Mostrando {filteredProducts.length} de {totalProductos} productos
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

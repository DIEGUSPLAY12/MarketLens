"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "@/lib/tipos";

type ValorProductosLocales = {
  registrarEdicion: (id: number, cambios: Partial<Product>) => void;
  registrarEliminacion: (id: number) => void;
  aplicarCambios: (productos: Product[]) => Product[];
};

const ProductosLocalesContext = createContext<ValorProductosLocales | undefined>(
  undefined,
);

// Guarda en memoria las ediciones y eliminaciones simuladas de la sesión
export function ProductosLocalesProvider({ children }: { children: ReactNode }) {
  const [ediciones, setEdiciones] = useState<Record<number, Partial<Product>>>({});
  const [idsEliminados, setIdsEliminados] = useState<number[]>([]);

  function registrarEdicion(id: number, cambios: Partial<Product>) {
    setEdiciones((anteriores) => ({
      ...anteriores,
      [id]: { ...anteriores[id], ...cambios },
    }));
  }

  function registrarEliminacion(id: number) {
    setIdsEliminados((anteriores) =>
      anteriores.includes(id) ? anteriores : [...anteriores, id],
    );
  }

  // Quita los productos eliminados y aplica las ediciones al resto
  function aplicarCambios(productos: Product[]): Product[] {
    return productos
      .filter((producto) => !idsEliminados.includes(producto.id))
      .map((producto) => ({ ...producto, ...ediciones[producto.id] }));
  }

  return (
    <ProductosLocalesContext.Provider
      value={{ registrarEdicion, registrarEliminacion, aplicarCambios }}
    >
      {children}
    </ProductosLocalesContext.Provider>
  );
}

// Devuelve las funciones para registrar y aplicar los cambios locales
export function useProductosLocales(): ValorProductosLocales {
  const contexto = useContext(ProductosLocalesContext);
  if (!contexto) {
    throw new Error(
      "useProductosLocales debe usarse dentro de un ProductosLocalesProvider",
    );
  }
  return contexto;
}

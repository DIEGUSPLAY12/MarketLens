import ProductsListClient from "@/components/ProductsListClient";
import { LIMITE_PRODUCTOS } from "@/lib/constants";
import { obtenerProductos } from "@/lib/api";
import type { Product } from "@/lib/tipos";

// Revalidación ISR: la página se regenera como máximo cada 60 segundos
export const revalidate = 60;

// Devuelve los productos del catálogo o null si la API falla
async function cargarProductos(): Promise<Product[] | null> {
  try {
    return await obtenerProductos(LIMITE_PRODUCTOS, revalidate);
  } catch {
    return null;
  }
}

export default async function PaginaCatalogo() {
  const productos = await cargarProductos();

  return (
    <section className="contenedor">
      <h1>Catálogo</h1>
      {productos ? (
        <ProductsListClient productosIniciales={productos} />
      ) : (
        <p className="mensaje-error">
          No se pudieron cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      )}
    </section>
  );
}

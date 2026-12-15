import ProductsListClient from "@/components/ProductsListClient";
import { LIMITE_PRODUCTOS } from "@/lib/constants";
import { obtenerProductos } from "@/lib/api";
import type { Product } from "@/lib/tipos";

// Revalidación ISR: la página se regenera como máximo cada 60 segundos
export const revalidate = 60;

export default async function Home() {
  let productos: Product[];
  try {
    productos = await obtenerProductos(LIMITE_PRODUCTOS, revalidate);
  } catch {
    return (
      <main className="contenedor">
        <h1>Catálogo</h1>
        <p className="mensaje-error">
          No se pudieron cargar los productos. Inténtalo de nuevo más tarde.
        </p>
      </main>
    );
  }

  return (
    <main className="contenedor">
      <h1>Catálogo</h1>
      <ProductsListClient productosIniciales={productos} />
    </main>
  );
}

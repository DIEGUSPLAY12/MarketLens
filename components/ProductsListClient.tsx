"use client";

import TarjetaProducto from "./TarjetaProducto";
import type { Product } from "@/lib/tipos";

type Props = { productosIniciales: Product[] };

// Lista de productos en formato grid
export default function ProductsListClient({ productosIniciales }: Props) {
  return (
    <section className="lista-productos">
      {productosIniciales.map((producto) => (
        <TarjetaProducto key={producto.id} producto={producto} />
      ))}
    </section>
  );
}

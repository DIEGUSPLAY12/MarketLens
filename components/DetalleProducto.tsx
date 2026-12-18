"use client";

import Image from "next/image";
import AccionesProducto from "./AccionesProducto";
import DatosProducto from "./DatosProducto";
import { useProductosLocales } from "@/context/ProductosLocalesContext";
import type { Product } from "@/lib/tipos";

type Props = { producto: Product };

// Detalle del producto con los cambios locales de la sesión aplicados
export default function DetalleProducto({ producto }: Props) {
  const { aplicarCambios } = useProductosLocales();
  const [productoActual] = aplicarCambios([producto]);

  if (!productoActual) {
    return <p className="mensaje-vacio">Este producto ha sido eliminado.</p>;
  }

  return (
    <>
      <div className="detalle">
        <Image
          src={productoActual.images[0] ?? productoActual.thumbnail}
          alt={productoActual.title}
          width={500}
          height={500}
          className="detalle-imagen"
        />
        <div className="detalle-datos">
          <h1>{productoActual.title}</h1>
          <DatosProducto producto={productoActual} precioGrande />
          <p>{productoActual.description}</p>
        </div>
      </div>
      <AccionesProducto producto={productoActual} />
    </>
  );
}

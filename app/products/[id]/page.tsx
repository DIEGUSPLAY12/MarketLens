import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AccionesProducto from "@/components/AccionesProducto";
import DatosProducto from "@/components/DatosProducto";
import { obtenerProductoPorId } from "@/lib/api";
import { RUTA_CATALOGO } from "@/lib/constants";

type Props = { params: Promise<{ id: string }> };

// Página de detalle de un producto, renderizada en el servidor
export default async function PaginaProducto({ params }: Props) {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);

  if (!producto) {
    notFound();
  }

  return (
    <article className="contenedor">
      <Link href={RUTA_CATALOGO} className="boton-enlace detalle-volver">
        Volver al catálogo
      </Link>
      <div className="detalle">
        <Image
          src={producto.images[0] ?? producto.thumbnail}
          alt={producto.title}
          width={500}
          height={500}
          className="detalle-imagen"
        />
        <div className="detalle-datos">
          <h1>{producto.title}</h1>
          <DatosProducto producto={producto} precioGrande />
          <p>{producto.description}</p>
        </div>
      </div>
      <AccionesProducto producto={producto} />
    </article>
  );
}

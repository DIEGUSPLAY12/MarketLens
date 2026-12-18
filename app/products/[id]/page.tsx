import Link from "next/link";
import { notFound } from "next/navigation";
import DetalleProducto from "@/components/DetalleProducto";
import { obtenerProductoPorId } from "@/lib/api";
import { RUTA_CATALOGO } from "@/lib/constants";

type Props = { params: Promise<{ id: string }> };

// Revalidación ISR: la página se regenera como máximo cada 60 segundos
export const revalidate = 60;

// Sin rutas en el build: cada producto se genera en su primera visita y queda cacheado
export async function generateStaticParams() {
  return [];
}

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
      <DetalleProducto producto={producto} />
    </article>
  );
}

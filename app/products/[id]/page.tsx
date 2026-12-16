import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AccionesProducto from "@/components/AccionesProducto";
import { obtenerProductoPorId } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

// Página de detalle de un producto, renderizada en el servidor
export default async function PaginaProducto({ params }: Props) {
  const { id } = await params;
  const producto = await obtenerProductoPorId(id);

  if (!producto) {
    notFound();
  }

  return (
    <article className="detalle">
      <Link href="/">Volver al catálogo</Link>
      <Image
        src={producto.images[0] ?? producto.thumbnail}
        alt={producto.title}
        width={500}
        height={500}
        className="detalle-imagen"
      />
      <h1>{producto.title}</h1>
      <p>Categoría: {producto.category}</p>
      <p>Precio: ${producto.price}</p>
      <p>Valoración: {producto.rating}</p>
      <p>Stock: {producto.stock}</p>
      <p>{producto.description}</p>
      <AccionesProducto producto={producto} />
    </article>
  );
}

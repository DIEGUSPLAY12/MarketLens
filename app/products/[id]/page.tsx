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
    <article className="contenedor">
      <Link href="/" className="detalle-volver">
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
          <p className="tarjeta-categoria">Categoría: {producto.category}</p>
          <p className="precio precio-grande">Precio: ${producto.price}</p>
          <p className="tarjeta-dato">Valoración: {producto.rating}</p>
          <p className="tarjeta-dato">Stock: {producto.stock}</p>
          <p>{producto.description}</p>
        </div>
      </div>
      <AccionesProducto producto={producto} />
    </article>
  );
}

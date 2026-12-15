import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/tipos";

type Props = { producto: Product };

// Tarjeta de presentación con los datos principales de un producto
export default function TarjetaProducto({ producto }: Props) {
  return (
    <article className="tarjeta">
      <Link href={`/products/${producto.id}`}>
        <Image
          src={producto.thumbnail}
          alt={producto.title}
          width={300}
          height={300}
          className="tarjeta-imagen"
        />
        <h2>{producto.title}</h2>
      </Link>
      <p>Categoría: {producto.category}</p>
      <p>Precio: ${producto.price}</p>
      <p>Valoración: {producto.rating}</p>
      <p>Stock: {producto.stock}</p>
    </article>
  );
}

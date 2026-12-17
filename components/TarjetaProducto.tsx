import Image from "next/image";
import Link from "next/link";
import DatosProducto from "./DatosProducto";
import type { Product } from "@/lib/tipos";

type Props = {
  producto: Product;
  puedeEliminar?: boolean;
  eliminando?: boolean;
  onEliminar?: (id: number) => void;
};

// Tarjeta de presentación con los datos principales de un producto
export default function TarjetaProducto({
  producto,
  puedeEliminar = false,
  eliminando = false,
  onEliminar,
}: Props) {
  return (
    <article className="tarjeta">
      <Link href={`/products/${producto.id}`} className="tarjeta-enlace">
        <Image
          src={producto.thumbnail}
          alt={producto.title}
          width={300}
          height={300}
          className="tarjeta-imagen"
        />
        <h2 className="tarjeta-titulo">{producto.title}</h2>
      </Link>
      <DatosProducto producto={producto} />
      {puedeEliminar && (
        <button
          type="button"
          className="boton-peligro"
          onClick={() => onEliminar?.(producto.id)}
          disabled={eliminando}
        >
          {eliminando ? "Eliminando..." : "Eliminar"}
        </button>
      )}
    </article>
  );
}

import type { Product } from "@/lib/tipos";

type Props = { producto: Product; precioGrande?: boolean };

// Datos comunes de un producto, compartidos por la tarjeta y el detalle
export default function DatosProducto({ producto, precioGrande = false }: Props) {
  return (
    <>
      <p className="tarjeta-categoria">Categoría: {producto.category}</p>
      <p className={precioGrande ? "precio precio-grande" : "precio"}>
        Precio: {producto.price} €
      </p>
      <p className="tarjeta-dato">Valoración: {producto.rating}</p>
      <p className="tarjeta-dato">Stock: {producto.stock}</p>
    </>
  );
}

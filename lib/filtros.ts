import type { Product } from "./tipos";

export type FiltrosProductos = {
  categoria: string;
  precioMin: string;
  precioMax: string;
};

// Un valor vacío significa que ese filtro no está activo
function cumplePrecio(precio: number, minimo: string, maximo: string): boolean {
  const superaMinimo = minimo === "" || precio >= Number(minimo);
  const respetaMaximo = maximo === "" || precio <= Number(maximo);
  return superaMinimo && respetaMaximo;
}

// Filtra por categoría, rango de precio y texto del título; devuelve un array nuevo
export function filterProducts(
  productos: Product[],
  filtros: FiltrosProductos,
  busqueda: string,
): Product[] {
  const texto = busqueda.trim().toLowerCase();
  return productos.filter(
    (producto) =>
      (filtros.categoria === "" || producto.category === filtros.categoria) &&
      cumplePrecio(producto.price, filtros.precioMin, filtros.precioMax) &&
      producto.title.toLowerCase().includes(texto),
  );
}

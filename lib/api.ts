import { API_URL, LIMITE_PRODUCTOS } from "./constants";
import type { Product, RespuestaLogin, User } from "./tipos";

type RespuestaProductos = { products: Product[] };
type RespuestaApiLogin = User & { accessToken: string };
type OpcionesFetch = RequestInit & { next?: { revalidate?: number } };

const CABECERA_JSON = { "Content-Type": "application/json" };

// Obtiene el texto de un error desconocido
export function getTextoError(error: unknown): string {
  return error instanceof Error ? error.message : "Ha ocurrido un error inesperado";
}

// Hace el fetch y devuelve el JSON; lanza un error en español si falla
async function pedirJson<T>(url: string, opciones?: OpcionesFetch): Promise<T> {
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) {
    throw new Error(`Error al conectar con el servidor (código ${respuesta.status})`);
  }
  return respuesta.json();
}

export async function obtenerProductos(
  limite: number,
  segundosRevalidacion?: number,
): Promise<Product[]> {
  const datos = await pedirJson<RespuestaProductos>(
    `${API_URL}/products?limit=${limite}`,
    { next: { revalidate: segundosRevalidacion } },
  );
  return datos.products;
}

export async function buscarProductos(texto: string): Promise<Product[]> {
  const datos = await pedirJson<RespuestaProductos>(
    `${API_URL}/products/search?q=${encodeURIComponent(texto)}&limit=${LIMITE_PRODUCTOS}`,
  );
  return datos.products;
}

// Devuelve null si el producto no existe (404)
export async function obtenerProductoPorId(id: string): Promise<Product | null> {
  const respuesta = await fetch(`${API_URL}/products/${id}`);
  if (respuesta.status === 404) {
    return null;
  }
  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar el producto (código ${respuesta.status})`);
  }
  return respuesta.json();
}

export async function iniciarSesion(
  usuario: string,
  clave: string,
): Promise<RespuestaLogin> {
  const respuesta = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: CABECERA_JSON,
    body: JSON.stringify({ username: usuario, password: clave }),
  });
  if (!respuesta.ok) {
    throw new Error("Usuario o contraseña incorrectos");
  }
  const datos: RespuestaApiLogin = await respuesta.json();
  const user: User = {
    id: datos.id,
    username: datos.username,
    email: datos.email,
    firstName: datos.firstName,
    lastName: datos.lastName,
    image: datos.image,
  };
  return { user, token: datos.accessToken };
}

export function editarProducto(
  id: number,
  cambios: Partial<Product>,
  token: string,
): Promise<Product> {
  return pedirJson<Product>(`${API_URL}/products/${id}`, {
    method: "PUT",
    headers: { ...CABECERA_JSON, Authorization: `Bearer ${token}` },
    body: JSON.stringify(cambios),
  });
}

export function eliminarProducto(id: number, token: string): Promise<Product> {
  return pedirJson<Product>(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

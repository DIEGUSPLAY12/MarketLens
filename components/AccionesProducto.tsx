"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { editarProducto, eliminarProducto } from "@/lib/api";
import { RETRASO_MENSAJE_MS } from "@/lib/constants";
import type { Product } from "@/lib/tipos";

type Props = { producto: Product };

// Comprueba que el texto sea un número válido y no negativo
function esNumeroValido(texto: string): boolean {
  const numero = Number(texto);
  return texto.trim() !== "" && Number.isFinite(numero) && numero >= 0;
}

// Obtiene el texto de un error desconocido
function getTextoError(error: unknown): string {
  return error instanceof Error ? error.message : "Ha ocurrido un error inesperado";
}

// Formulario de edición y botón de eliminación (solo con sesión iniciada)
export default function AccionesProducto({ producto }: Props) {
  const { state } = useAuth();
  const router = useRouter();
  const [titulo, setTitulo] = useState(producto.title);
  const [precio, setPrecio] = useState(String(producto.price));
  const [stock, setStock] = useState(String(producto.stock));
  const [guardando, setGuardando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Borra el mensaje de éxito pasados unos segundos
  useEffect(() => {
    if (!mensaje) {
      return;
    }
    const temporizador = setTimeout(() => setMensaje(""), RETRASO_MENSAJE_MS);
    return () => clearTimeout(temporizador);
  }, [mensaje]);

  if (!state.isAuthenticated || !state.token) {
    return null;
  }
  const token = state.token;
  const ocupado = guardando || eliminando;

  async function manejarGuardado(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setError("");
    setMensaje("");
    if (!esNumeroValido(precio) || !esNumeroValido(stock)) {
      setError("El precio y el stock deben ser números válidos y no negativos");
      return;
    }
    setGuardando(true);
    try {
      await editarProducto(
        producto.id,
        { title: titulo, price: Number(precio), stock: Number(stock) },
        token,
      );
      setMensaje("Producto actualizado (simulado)");
    } catch (fallo) {
      setError(getTextoError(fallo));
    } finally {
      setGuardando(false);
    }
  }

  async function manejarEliminacion() {
    if (!window.confirm("¿Seguro que quieres eliminar este producto?")) {
      return;
    }
    setError("");
    setMensaje("");
    setEliminando(true);
    try {
      await eliminarProducto(producto.id, token);
      router.push("/");
    } catch (fallo) {
      setError(getTextoError(fallo));
      setEliminando(false);
    }
  }

  return (
    <section className="acciones">
      <form onSubmit={manejarGuardado}>
        <label>
          Título
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} />
        </label>
        <label>
          Precio
          <input value={precio} onChange={(e) => setPrecio(e.target.value)} />
        </label>
        <label>
          Stock
          <input value={stock} onChange={(e) => setStock(e.target.value)} />
        </label>
        <button type="submit" disabled={ocupado}>
          {guardando ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
      <button type="button" onClick={manejarEliminacion} disabled={ocupado}>
        {eliminando ? "Eliminando..." : "Eliminar producto"}
      </button>
      {error && <p className="error">{error}</p>}
      {mensaje && <p className="mensaje">{mensaje}</p>}
    </section>
  );
}

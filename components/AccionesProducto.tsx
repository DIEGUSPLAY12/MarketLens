"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useProductosLocales } from "@/context/ProductosLocalesContext";
import { editarProducto, eliminarProducto, getTextoError } from "@/lib/api";
import { RETRASO_MENSAJE_MS, RUTA_CATALOGO } from "@/lib/constants";
import type { Product } from "@/lib/tipos";

type Props = { producto: Product };

// Comprueba que el texto sea un número válido y no negativo
function esNumeroValido(texto: string): boolean {
  const numero = Number(texto);
  return texto.trim() !== "" && Number.isFinite(numero) && numero >= 0;
}

// Formulario de edición y botón de eliminación (solo con sesión iniciada)
export default function AccionesProducto({ producto }: Props) {
  const { state } = useAuth();
  const { registrarEdicion, registrarEliminacion } = useProductosLocales();
  const router = useRouter();
  const [titulo, setTitulo] = useState(producto.title);
  const [precio, setPrecio] = useState(String(producto.price));
  const [stock, setStock] = useState(String(producto.stock));
  const [guardando, setGuardando] = useState(false);
  const [eliminando, setEliminando] = useState(false);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  // Borra el mensaje de éxito pasados unos segundos
  useEffect(() => {
    if (!mensajeExito) {
      return;
    }
    const temporizador = setTimeout(() => setMensajeExito(""), RETRASO_MENSAJE_MS);
    return () => clearTimeout(temporizador);
  }, [mensajeExito]);

  if (!state.isAuthenticated || !state.token) {
    return null;
  }
  const token = state.token;
  const ocupado = guardando || eliminando;

  function limpiarMensajes() {
    setError("");
    setMensajeExito("");
  }

  async function manejarGuardado(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    limpiarMensajes();
    if (!esNumeroValido(precio) || !esNumeroValido(stock)) {
      setError("El precio y el stock deben ser números válidos y no negativos");
      return;
    }
    setGuardando(true);
    // Se guarda lo enviado por el usuario, no la respuesta de ejemplo de la API
    const cambios = { title: titulo, price: Number(precio), stock: Number(stock) };
    try {
      await editarProducto(producto.id, cambios, token);
      registrarEdicion(producto.id, cambios);
      setMensajeExito("Producto actualizado (simulado)");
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
    limpiarMensajes();
    setEliminando(true);
    try {
      await eliminarProducto(producto.id, token);
      registrarEliminacion(producto.id);
      router.push(RUTA_CATALOGO);
    } catch (fallo) {
      setError(getTextoError(fallo));
      setEliminando(false);
    }
  }

  return (
    <section className="acciones">
      <h2>Gestionar producto</h2>
      <form className="acciones-formulario" onSubmit={manejarGuardado}>
        <label>
          Título
          <input value={titulo} onChange={(evento) => setTitulo(evento.target.value)} />
        </label>
        <label>
          Precio
          <input value={precio} onChange={(evento) => setPrecio(evento.target.value)} />
        </label>
        <label>
          Stock
          <input value={stock} onChange={(evento) => setStock(evento.target.value)} />
        </label>
        <button type="submit" disabled={ocupado}>
          {guardando ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
      <button
        type="button"
        className="boton-peligro acciones-eliminar"
        onClick={manejarEliminacion}
        disabled={ocupado}
      >
        {eliminando ? "Eliminando..." : "Eliminar producto"}
      </button>
      {error && <p className="mensaje-error">{error}</p>}
      {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}
    </section>
  );
}

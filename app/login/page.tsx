"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getTextoError, iniciarSesion } from "@/lib/api";
import { RUTA_CATALOGO } from "@/lib/constants";

export default function PaginaLogin() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const { dispatch } = useAuth();
  const router = useRouter();

  // Valida el formulario, inicia sesión y redirige al catálogo
  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!usuario.trim() || !clave.trim()) {
      setError("Introduce el usuario y la contraseña");
      return;
    }

    setError("");
    setCargando(true);
    try {
      const { user, token } = await iniciarSesion(usuario, clave);
      dispatch({ type: "LOGIN_SUCCESS", payload: { user, token } });
      router.push(RUTA_CATALOGO);
    } catch (fallo) {
      setError(getTextoError(fallo));
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="pagina-login">
      <section className="login-tarjeta">
        <h1>Iniciar sesión</h1>
        <form onSubmit={manejarEnvio}>
          <label htmlFor="usuario">Usuario</label>
          <input
            id="usuario"
            type="text"
            value={usuario}
            onChange={(evento) => setUsuario(evento.target.value)}
          />
          <label htmlFor="clave">Contraseña</label>
          <input
            id="clave"
            type="password"
            value={clave}
            onChange={(evento) => setClave(evento.target.value)}
          />
          {error && (
            <p role="alert" className="mensaje-error">
              {error}
            </p>
          )}
          <button type="submit" disabled={cargando}>
            {cargando ? "Entrando..." : "Entrar"}
          </button>
        </form>
        <p className="login-ayuda">Credenciales de prueba: emilys / emilyspass</p>
      </section>
    </div>
  );
}

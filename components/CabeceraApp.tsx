"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { RUTA_CATALOGO, RUTA_LOGIN } from "@/lib/constants";

// Cabecera con el título, el usuario y el acceso o cierre de sesión
export default function CabeceraApp() {
  const { state, dispatch } = useAuth();
  const router = useRouter();

  function cerrarSesion() {
    dispatch({ type: "LOGOUT" });
    router.push(RUTA_LOGIN);
  }

  return (
    <header className="cabecera">
      <Link href={RUTA_CATALOGO} className="cabecera-titulo">
        MarketLens
      </Link>
      {state.isAuthenticated && state.user ? (
        <div className="cabecera-usuario">
          <span>{state.user.firstName}</span>
          <button type="button" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <Link href={RUTA_LOGIN} className="boton-enlace">
          Iniciar sesión
        </Link>
      )}
    </header>
  );
}

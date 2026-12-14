"use client";

import { createContext, useContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import {
  authReducer,
  ESTADO_AUTH_INICIAL,
  type AuthAction,
  type AuthState,
} from "./authReducer";

type ValorAuthContext = {
  state: AuthState;
  dispatch: Dispatch<AuthAction>;
};

const AuthContext = createContext<ValorAuthContext | undefined>(undefined);

// Provee el estado de autenticación a toda la aplicación
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, ESTADO_AUTH_INICIAL);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

// Devuelve el estado y el dispatch de autenticación
export function useAuth(): ValorAuthContext {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return contexto;
}

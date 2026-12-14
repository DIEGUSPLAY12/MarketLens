import type { RespuestaLogin, User } from "@/lib/tipos";

export type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
};

export type AuthAction =
  | { type: "LOGIN_SUCCESS"; payload: RespuestaLogin }
  | { type: "LOGOUT" };

export const ESTADO_AUTH_INICIAL: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

// Calcula el nuevo estado de autenticación según la acción
export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      return ESTADO_AUTH_INICIAL;
  }
}

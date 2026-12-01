export interface LoginRequest {
  nombreUsuario: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresAtUtc: string;
  usuarioId: number;
  nombreUsuario: string;
  rol: string;
}

export interface AuthSession {
  accessToken: string;
  tokenType: string;
  expiresAtUtc: string;
  usuarioId: number;
  nombreUsuario: string;
  rol: string;
}


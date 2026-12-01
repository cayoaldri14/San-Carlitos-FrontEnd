export interface UsuarioQuery {
  pageNumber: number;
  pageSize: number;
  nombreUsuario?: string;
  correo?: string;
  rol?: string;
  ordenarPor?: string;
  descendente?: boolean;
}

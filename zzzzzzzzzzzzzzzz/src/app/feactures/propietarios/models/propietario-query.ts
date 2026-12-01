export interface PropietarioQuery {
  pageNumber: number;
  pageSize: number;
  nombre?: string;
  apellido?: string;
  correo?: string;
  ordenarPor?: string;
  descendente?: boolean;
}

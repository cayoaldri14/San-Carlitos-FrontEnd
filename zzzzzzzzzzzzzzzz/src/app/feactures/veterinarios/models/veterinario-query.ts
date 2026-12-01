export interface VeterinarioQuery {
  pageNumber: number;
  pageSize: number;
  nombre?: string;
  apellido?: string;
  especialidad?: string;
  ordenarPor?: string;
  descendente?: boolean;
}

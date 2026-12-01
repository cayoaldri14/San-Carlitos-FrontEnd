export interface MascotaQuery {
  pageNumber: number;
  pageSize: number;
  nombre?: string;
  especie?: string;
  propietarioNombre?: string;
  ordenarPor?: string;
  descendente?: boolean;

}

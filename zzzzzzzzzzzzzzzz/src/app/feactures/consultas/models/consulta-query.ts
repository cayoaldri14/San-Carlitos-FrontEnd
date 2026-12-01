export interface ConsultaQuery {
  pageNumber: number;
  pageSize: number;
  mascotaNombre?: string;
  veterinarioNombre?: string;
  ordenarPor?: string;
  descendente?: boolean;
}

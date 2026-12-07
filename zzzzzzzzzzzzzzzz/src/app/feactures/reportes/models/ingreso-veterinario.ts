
export interface IngresoVeterinario {
  veterinarioId: number;
  veterinarioNombre: string;
  cantidadConsultas: number;
  ingresosConsultas: number;
  ingresosTratamientos: number;
  ingresoTotal: number;
  promedioPorConsulta: number;
}

export interface ReporteIngresosVeterinarios {
  inicio: string;
  fin: string;
  veterinarios: IngresoVeterinario[];
  resumenGeneral: IngresoVeterinario;
}

export interface ReporteIngresosPaginado {
  items: IngresoVeterinario[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface ReporteQuery {
  pageNumber: number;
  pageSize: number;
  veterinarioNombre: string;
  cantidadConsultas: number;
  ordenarPor: string;
  descendente: boolean;
}

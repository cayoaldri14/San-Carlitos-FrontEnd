export interface Tratamiento {
  id: number;
  consultaId: number;
  consultaMotivo?: string;
  descripcion: string;
  medicamento: string;
  dosis: string;
  duracionDias: number;
  costo: number;

}

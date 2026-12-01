export interface ConsultaCreate {
  mascotaId: number;
  veterinarioId: number;
  fechaConsulta: string;
  motivo: string;
  diagnostico: string;
  costo: number;
  tratamientos: CrearTratamiento[];
}

export interface CrearTratamiento {
  descripcion: string;
  medicamento: string;
  dosis: string;
  duracionDias: number;
  costo: number;
}

export interface AgendaDiaria {
  fecha: string;
  cantidadVeterinarios: number;
  totalConsultas: number;
  importeTotalConsultas: number;
  veterinarios: VeterinarioAgenda[];
}

export interface VeterinarioAgenda {
  veterinarioId: number;
  veterinario: string;
  especialidad: string;
  cantidadConsultas: number;
  importeTotal: number;
  atenciones: AtencionAgenda[];
}

export interface AtencionAgenda {
  hora: string;
  mascota: string;
  especie: string;
  propietario: string;
  celularPropietario: string;
  motivo: string;
  diagnostico?: string | null;
  costo: number;
}

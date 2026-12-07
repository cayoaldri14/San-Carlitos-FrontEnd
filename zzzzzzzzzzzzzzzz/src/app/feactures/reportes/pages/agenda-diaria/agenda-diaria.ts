import {
  Component,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';

import { ReporteService } from '../../services/reporte-service';
import { AgendaDiaria } from '../../models/agenda-diaria';

@Component({
  selector: 'app-agenda-diaria',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './agenda-diaria.html',
  styleUrl: './agenda-diaria.css'
})
export class AgendaDiariaComponent {

  private reporteService = inject(ReporteService);

  // Detectar cambios
  private cdr = inject(ChangeDetectorRef);

  // Fecha de la agenda
  fecha: string = '';

  // Datos de la agenda
  agenda: AgendaDiaria | null = null;

  // Estados de la pantalla
  cargando: boolean = false;
  buscado: boolean = false;
  mensajeError: string = '';

  // Veterinarios ordenados por cantidad de consultas
  get veterinariosOrdenados() {
    return [...(this.agenda?.veterinarios ?? [])].sort(
      (a, b) => b.cantidadConsultas - a.cantidadConsultas
    );
  }

  constructor() {

    // Establecer fecha actual
    this.fecha = this.obtenerFechaActual();

  }

  // Obtener fecha actual en formato YYYY-MM-DD
  private obtenerFechaActual(): string {

    const hoy = new Date();

    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;

  }

  // Buscar agenda diaria
  buscar(): void {

    this.mensajeError = '';

    if (!this.fecha) {

      this.mensajeError =
        'Debe seleccionar una fecha para consultar la agenda.';

      this.cdr.detectChanges();

      return;

    }

    this.buscado = true;

    this.cargarAgenda();

    this.cdr.detectChanges();

  }

  // Consultar agenda en el backend
  private cargarAgenda(): void {

    this.cargando = true;
    this.mensajeError = '';

    this.agenda = null;

    this.cdr.detectChanges();

    this.reporteService
      .obtenerAgendaDiaria(this.fecha)
      .pipe(
        finalize(() => {

          this.cargando = false;

          this.cdr.detectChanges();

        })
      )
      .subscribe({

        next: (respuesta) => {

          this.agenda = respuesta;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(
            'Error al obtener agenda diaria:',
            error
          );

          this.agenda = null;

          this.mensajeError =
            error.error?.mensaje ||
            'Ocurrió un error al generar la agenda diaria.';

          this.cdr.detectChanges();

        }

      });

  }

  // Imprimir agenda
  imprimirAgenda(): void {

    window.print();

  }

}
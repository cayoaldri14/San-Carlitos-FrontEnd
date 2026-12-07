
import {
  Component,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';

import { ReporteService } from '../../services/reporte-service';

import {
  IngresoVeterinario,
  ReporteQuery
} from '../../models/ingreso-veterinario';

@Component({
  selector: 'app-ingresos-veterinarios',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './ingresos-veterinarios.html',
  styleUrl: './ingresos-veterinarios.css'
})
export class IngresosVeterinarios {

  private reporteService = inject(ReporteService);

  // Detectar cambios
  private cdr = inject(ChangeDetectorRef);

  // Fechas del reporte
  fechaInicio: string = '';
  fechaFin: string = '';

  // Lista de ingresos por veterinario
  ingresos: IngresoVeterinario[] = [];

  // Resumen general
  resumenGeneral: IngresoVeterinario | null = null;

  // Paginación
  pageNumber: number = 1;
  pageSize: number = 5;
  totalCount: number = 0;
  totalPages: number = 0;

  // Filtros y ordenamiento
  veterinarioNombre: string = '';
  cantidadConsultas: number = 0;
  ordenarPor: string = 'Id';
  descendente: boolean = false;

  // Estados de pantalla
  cargando: boolean = false;
  buscado: boolean = false;
  mensajeError: string = '';

  // Obtener parámetros de búsqueda
  private obtenerQuery(): ReporteQuery {

    return {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      veterinarioNombre: this.veterinarioNombre,
      cantidadConsultas: this.cantidadConsultas,
      ordenarPor: this.ordenarPor,
      descendente: this.descendente
    };

  }

  // Generar reporte al presionar el botón
  buscar(): void {

    if (this.cargando) {
      return;
    }

    this.mensajeError = '';

    // Validar fechas
    if (!this.fechaInicio || !this.fechaFin) {

      this.mensajeError =
        'Debe seleccionar la fecha de inicio y fin.';

      this.cdr.detectChanges();

      return;

    }

    // Validar rango de fechas
    if (this.fechaInicio > this.fechaFin) {

      this.mensajeError =
        'La fecha inicial no puede ser mayor que la fecha final.';

      this.cdr.detectChanges();

      return;

    }

    // Reiniciar paginación
    this.pageNumber = 1;

    // Indicar que se realizó una búsqueda
    this.buscado = true;

    // Consultar información
    this.cargarReporte();

    this.cdr.detectChanges();

  }

  // Cargar resumen general y detalle paginado
  private cargarReporte(): void {

    this.cargando = true;
    this.mensajeError = '';

    this.ingresos = [];
    this.resumenGeneral = null;

    this.totalCount = 0;
    this.totalPages = 0;

    this.cdr.detectChanges();

    const query = this.obtenerQuery();

    forkJoin({

      general: this.reporteService.obtenerIngresosVeterinarios(
        this.fechaInicio,
        this.fechaFin
      ),

      paginado: this.reporteService.obtenerIngresosVeterinariosPaginado(
        this.fechaInicio,
        this.fechaFin,
        query
      )

    })
    .pipe(
      finalize(() => {

        this.cargando = false;

        this.cdr.detectChanges();

      })
    )
    .subscribe({

      next: (respuesta) => {

        // Resumen general
        this.resumenGeneral =
          respuesta.general.resumenGeneral;

        // Detalle paginado
        this.ingresos =
          respuesta.paginado.items;

        // Información de paginación
        this.pageNumber =
          respuesta.paginado.pageNumber;

        this.pageSize =
          respuesta.paginado.pageSize;

        this.totalCount =
          respuesta.paginado.totalCount;

        this.totalPages =
          respuesta.paginado.totalPages;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(
          'Error al generar reporte:',
          error
        );

        this.ingresos = [];
        this.resumenGeneral = null;

        this.totalCount = 0;
        this.totalPages = 0;

        this.mensajeError =
          error.error?.mensaje ||
          'Ocurrió un error al generar el reporte de ingresos.';

        this.cdr.detectChanges();

      }

    });

  }

  // Cambiar de página
  cambiarPagina(
    nuevaPagina: number,
    nuevoTamano: number
  ): void {

    if (!this.buscado || this.cargando) {
      return;
    }

    if (nuevaPagina < 1 || nuevaPagina > this.totalPages) {
      return;
    }

    this.pageNumber = nuevaPagina;
    this.pageSize = nuevoTamano;

    this.cargarPagina();

    this.cdr.detectChanges();

  }

  // Cargar solamente la página solicitada
  private cargarPagina(): void {

    this.cargando = true;
    this.mensajeError = '';

    this.cdr.detectChanges();

    this.reporteService
      .obtenerIngresosVeterinariosPaginado(
        this.fechaInicio,
        this.fechaFin,
        this.obtenerQuery()
      )
      .pipe(
        finalize(() => {

          this.cargando = false;

          this.cdr.detectChanges();

        })
      )
      .subscribe({

        next: (respuesta) => {

          this.ingresos = respuesta.items;

          this.pageNumber = respuesta.pageNumber;
          this.pageSize = respuesta.pageSize;
          this.totalCount = respuesta.totalCount;
          this.totalPages = respuesta.totalPages;

          this.cdr.detectChanges();

        },

        error: (error) => {

          console.error(
            'Error al cambiar de página:',
            error
          );

          this.mensajeError =
            error.error?.mensaje ||
            'No se pudo cargar la página solicitada.';

          this.cdr.detectChanges();

        }

      });

  }

  // Imprimir reporte
  imprimirReporte(): void {

    window.print();

  }

}

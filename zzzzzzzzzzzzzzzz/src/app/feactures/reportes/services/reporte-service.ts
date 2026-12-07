
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AgendaDiaria } from '../models/agenda-diaria';

import {
  ReporteIngresosVeterinarios,
  ReporteIngresosPaginado,
  ReporteQuery
} from '../models/ingreso-veterinario';

import { environment } from '../../../../environments/environmen';

@Injectable({
  providedIn: 'root'
})
export class ReporteService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl + '/reportes';

  // Obtener reporte general de ingresos
  obtenerIngresosVeterinarios(
    inicio: string,
    fin: string
  ): Observable<ReporteIngresosVeterinarios> {

    const params = new HttpParams()
      .set('inicio', inicio)
      .set('fin', fin);

    return this.http.get<ReporteIngresosVeterinarios>(
      `${this.apiUrl}/ingresos-veterinarios`,
      { params }
    );
  }

  // Obtener reporte paginado de ingresos
  obtenerIngresosVeterinariosPaginado(
    inicio: string,
    fin: string,
    query: ReporteQuery
  ): Observable<ReporteIngresosPaginado> {

    const params = new HttpParams()
      .set('inicio', inicio)
      .set('fin', fin)
      .set('pageNumber', query.pageNumber)
      .set('pageSize', query.pageSize)
      .set('veterinarioNombre', query.veterinarioNombre)
      .set('cantidadConsultas', query.cantidadConsultas)
      .set('ordenarPor', query.ordenarPor)
      .set('descendente', query.descendente);

    return this.http.get<ReporteIngresosPaginado>(
      `${this.apiUrl}/ingresos-veterinarios/paginado`,
      { params }
    );
  }

  // Obtener agenda diaria
  obtenerAgendaDiaria(
    fecha: string
  ): Observable<AgendaDiaria> {

    const params = new HttpParams()
      .set('fecha', fecha);

    return this.http.get<AgendaDiaria>(
      `${this.apiUrl}/agenda-diaria`,
      { params }
    );
  }

}

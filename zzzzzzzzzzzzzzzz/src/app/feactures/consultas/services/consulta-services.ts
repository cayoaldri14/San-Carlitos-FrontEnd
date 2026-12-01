
import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

import { Consulta } from '../models/consulta';
import { Paginacion } from '../../../core/models/paginacion';
import { ConsultaQuery } from '../models/consulta-query';
import { environment } from '../../../../environments/environmen';

@Service()
export class ConsultaServices {

  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/consultas`;

  listarPaginado(
    consulta: ConsultaQuery
  ): Observable<Paginacion<Consulta>> {

    let params = new HttpParams()
      .set('pageNumber', consulta.pageNumber)
      .set('pageSize', consulta.pageSize);

    if (consulta.mascotaNombre) {
      params = params.set('mascotaNombre', consulta.mascotaNombre);
    }

    if (consulta.veterinarioNombre) {
      params = params.set('veterinarioNombre', consulta.veterinarioNombre);
    }

    if (consulta.ordenarPor) {
      params = params.set('ordenarPor', consulta.ordenarPor);
    }

    if (consulta.descendente !== undefined) {
      params = params.set('descendente', consulta.descendente);
    }

    return this.http.get<Paginacion<Consulta>>(
      `${this.apiUrl}/paginado`,
      { params }
    );
  }
  obtenerTodas(): Observable<Consulta[]> {
  return this.http.get<Consulta[]>(this.apiUrl);
}

obtenerPorId(id: number): Observable<Consulta> {
  return this.http.get<Consulta>(`${this.apiUrl}/${id}`);
}

  consultaCreate(dto: any): Observable<any> {
  return this.http.post<any>(
    `${this.apiUrl}/completa`,
    dto
  );
}

 //eliminar Consulta

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }

}

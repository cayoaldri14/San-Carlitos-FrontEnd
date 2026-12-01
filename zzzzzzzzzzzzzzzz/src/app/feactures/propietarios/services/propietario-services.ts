import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Propietario } from '../models/propietario';
import { PropietarioQuery } from '../models/propietario-query';
import { Paginacion } from '../../../core/models/paginacion';


@Service()
export class PropietarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/propietarios`;

    //Listar Propietario
    
    listarPaginado(
  consulta: PropietarioQuery
): Observable<Paginacion<Propietario>> {

  let params = new HttpParams()
    .set('pageNumber', consulta.pageNumber)
    .set('pageSize', consulta.pageSize);

  if (consulta.nombre) {
    params = params.set('nombre', consulta.nombre);
  }

  if (consulta.apellido) {
    params = params.set('apellido', consulta.apellido);
  }

  if (consulta.correo) {
    params = params.set('correo', consulta.correo);
  }

  if (consulta.ordenarPor) {
    params = params.set('ordenarPor', consulta.ordenarPor);
  }

  if (consulta.descendente !== undefined) {
    params = params.set('descendente', consulta.descendente);
  }

  return this.http.get<Paginacion<Propietario>>(
    `${this.apiUrl}/paginado`,
    { params }
  );
}


    // Obtener por Id

    obtenerPorId(id: number): Observable<Propietario>{
        return this.http.get<Propietario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Propietario

    registrar(propietario: Omit<Propietario, 'id'>): Observable<Propietario> {
    return this.http.post<Propietario>(this.apiUrl, propietario);

    }

    //Actualizar Propietario
      actualizar(id: number, mascota: Omit<Propietario, 'id'>): Observable<Propietario> {
    return this.http.put<Propietario>(`${this.apiUrl}/${id}`, mascota);

    }

    //eliminar Propietario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}

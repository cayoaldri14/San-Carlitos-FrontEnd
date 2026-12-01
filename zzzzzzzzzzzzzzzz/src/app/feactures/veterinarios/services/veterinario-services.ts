import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Veterinario } from '../models/veterinario';
import { VeterinarioQuery } from '../models/veterinario-query';
import { Paginacion } from '../../../core/models/paginacion';


@Service()
export class VeterinarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/veterinarios`;

    //Registrar Veterinario
    
    listarPaginado(
  consulta: VeterinarioQuery
): Observable<Paginacion<Veterinario>> {

  let params = new HttpParams()
    .set('pageNumber', consulta.pageNumber)
    .set('pageSize', consulta.pageSize);

  if (consulta.nombre) {
    params = params.set('nombre', consulta.nombre);
  }

  if (consulta.apellido) {
    params = params.set('apellido', consulta.apellido);
  }

  if (consulta.especialidad) {
    params = params.set('especialidad', consulta.especialidad);
  }

  if (consulta.ordenarPor) {
    params = params.set('ordenarPor', consulta.ordenarPor);
  }

  if (consulta.descendente !== undefined) {
    params = params.set('descendente', consulta.descendente);
  }

  return this.http.get<Paginacion<Veterinario>>(
    `${this.apiUrl}/paginado`,
    { params }
  );
}

    // Obtener por Id

    obtenerPorId(id: number): Observable<Veterinario>{
        return this.http.get<Veterinario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Veterinario

    registrar(veterinario: Omit<Veterinario, 'id'>): Observable<Veterinario> {
    return this.http.post<Veterinario>(this.apiUrl, veterinario);

    }

    //Actualizar Veterinario
      actualizar(id: number, veterinario: Omit<Veterinario, 'id'>): Observable<Veterinario> {
    return this.http.put<Veterinario>(`${this.apiUrl}/${id}`, veterinario);

    }

    //eliminar Veterinario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}

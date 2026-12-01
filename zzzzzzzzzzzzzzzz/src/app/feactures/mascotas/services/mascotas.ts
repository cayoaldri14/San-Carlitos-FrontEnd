import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Mascota } from '../models/mascota';
import { MascotaQuery } from '../models/mascota-query';
import { Paginacion } from '../../../core/models/paginacion';

@Service()
export class MascotasService {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/mascotas`;
    

    //Listar Mascotas
    
    listarPaginado(
  consulta: MascotaQuery
): Observable<Paginacion<Mascota>> {

  let params = new HttpParams()
    .set('pageNumber', consulta.pageNumber)
    .set('pageSize', consulta.pageSize);

  if (consulta.nombre) {
    params = params.set('nombre', consulta.nombre);
  }

  if (consulta.especie) {
    params = params.set('especie', consulta.especie);
  }

  if (consulta.propietarioNombre) {
  params = params.set('propietarioNombre', consulta.propietarioNombre);
  }

  if (consulta.ordenarPor) {
    params = params.set('ordenarPor', consulta.ordenarPor);
  }

  if (consulta.descendente !== undefined) {
    params = params.set('descendente', consulta.descendente);
  }

  return this.http.get<Paginacion<Mascota>>(
    `${this.apiUrl}/paginado`,
    { params }
  );
}


    // Obtener por Id

    obtenerPorId(id: number): Observable<Mascota>{
        return this.http.get<Mascota>(`${this.apiUrl}/${id}`);
    }

    // Registrar Mascota

    registrar(mascota: Omit<Mascota, 'id'>): Observable<Mascota> {
    return this.http.post<Mascota>(this.apiUrl, mascota);

    }

    //Actualizar Mascota
      actualizar(id: number, mascota: Omit<Mascota, 'id'>): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.apiUrl}/${id}`, mascota);

    }

    //eliminar Mascota

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}

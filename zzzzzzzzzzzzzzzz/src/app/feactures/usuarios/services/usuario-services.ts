import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';
import { Paginacion } from '../../../core/models/paginacion';
import { UsuarioQuery } from '../models/usuario-query';

@Service()
export class UsuarioServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/usuarios`;

    //Registrar Usuario

    listarPaginado(
  consulta: UsuarioQuery
): Observable<Paginacion<Usuario>> {

  let params = new HttpParams()
    .set('pageNumber', consulta.pageNumber)
    .set('pageSize', consulta.pageSize);

  if (consulta.nombreUsuario) {
    params = params.set('nombreUsuario', consulta.nombreUsuario);
  }

  if (consulta.correo) {
    params = params.set('correo', consulta.correo);
  }

  if (consulta.rol) {
    params = params.set('rol', consulta.rol);
  }

  if (consulta.ordenarPor) {
    params = params.set('ordenarPor', consulta.ordenarPor);
  }

  if (consulta.descendente !== undefined) {
    params = params.set('descendente', consulta.descendente);
  }

  return this.http.get<Paginacion<Usuario>>(
    `${this.apiUrl}/paginado`,
    { params }
  );
}


    // Obtener por Id

    obtenerPorId(id: number): Observable<Usuario>{
        return this.http.get<Usuario>(`${this.apiUrl}/${id}`);
    }

    // Registrar Usuario

    registrar(usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);

    }

    //Actualizar Usuario
      actualizar(id: number, usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario);

    }

    //eliminar Usuario

    eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);

    }
}


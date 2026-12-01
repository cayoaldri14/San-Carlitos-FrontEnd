import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs/internal/Observable';
import { Tratamiento } from '../models/tratamiento';

@Service()
export class TratamientoServices {
      private http = inject(HttpClient);
      private apiUrl = `${environment.apiUrl}/tratamientos`;

      obtenerPorConsulta(consultaId: number): Observable<Tratamiento[]> {

    return this.http.get<Tratamiento[]>(
      `${this.apiUrl}/consulta/${consultaId}`
    );

  }

}

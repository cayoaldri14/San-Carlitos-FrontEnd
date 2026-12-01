import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({

  selector: 'app-acceso-denegado',

  standalone: true,

  imports: [
    RouterLink
  ],

  template: `
    <div class="container">

      <h1>Acceso denegado</h1>

      <p>
        No tienes permisos para acceder a esta sección.
      </p>

      <a routerLink="/inicio">
        Volver al inicio
      </a>

    </div>
  `

})
export class AccesoDenegadoComponent {}
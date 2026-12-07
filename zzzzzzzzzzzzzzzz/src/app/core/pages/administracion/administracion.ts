import { Component, inject } from '@angular/core';

import { AuthService } from '../../services/auth.service';
@Component({

  selector: 'app-administracion',

  standalone: true,

  styleUrl: './administracion.css',

  template: `
    <div class="container">

      <h1>Panel de administración</h1>

      <p>
        Bienvenido administrador:
        {{ authService.usuario()?.nombreUsuario }}
      </p>

      <p>
        Este módulo es exclusivo para el rol Administrador.
      </p>

    </div>
  `

})

export class Administracion {

  authService = inject(AuthService);

}

import { Component, inject } from '@angular/core';

import { AuthService } from '../../services/auth.service';

@Component({

  selector: 'app-inicio',

  standalone: true,

  template: `
    <div class="container">

      <h1>Panel principal</h1>

      <p>
        Bienvenido,
        {{ authService.usuario()?.nombreUsuario }}
      </p>

      <p>
        Rol:
        {{ authService.obtenerRol() }}
      </p>

    </div>
  `

})

export class Inicio {

  authService = inject(AuthService);

}

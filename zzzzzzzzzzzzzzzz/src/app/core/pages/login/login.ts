import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router, ActivatedRoute } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    ReactiveFormsModule
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'

})

export class Login {

  private fb = inject(FormBuilder);

  private authService = inject(AuthService);

  private router = inject(Router);

  private route = inject(ActivatedRoute);

  cargando = false;

  mensajeError = '';

  formulario = this.fb.nonNullable.group({

    nombreUsuario: [
      '',
      [
        Validators.required
      ]
    ],

    password: [
      '',
      [
        Validators.required
      ]
    ]

  });

  iniciarSesion(): void {

    if (this.formulario.invalid) {

      this.formulario.markAllAsTouched();

      return;

    }

    this.cargando = true;

    this.mensajeError = '';

    const datos = this.formulario.getRawValue();

    this.authService.login(datos).subscribe({

      next: () => {

        this.cargando = false;

        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

        // EVITAR REDIRECCIONES EXTERNAS
        if (returnUrl?.startsWith('/') && !returnUrl.startsWith('//')) {

          this.router.navigateByUrl(returnUrl);

        } else {

          this.router.navigateByUrl(
            this.authService.obtenerRutaInicial()
          );

        }

      },

      error: (error) => {

        this.cargando = false;

        if (error.status === 401) {

          this.mensajeError = 'Usuario o contraseña incorrectos.';

        } else if (error.status === 0) {

          this.mensajeError = 'No se pudo conectar con el servidor.';

        } else {

          this.mensajeError = 'Ocurrió un error al iniciar sesión.';

        }

      }

    });

  }

}

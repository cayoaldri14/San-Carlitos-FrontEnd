import { HttpInterceptorFn } from '@angular/common/http';

import { inject } from '@angular/core';

import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';

import { HttpErrorResponse } from '@angular/common/http';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  const token = authService.obtenerToken();

  let request = req;

  // AGREGAR EL TOKEN SI EXISTE
  if (token) {

    request = req.clone({

      setHeaders: {

        Authorization: `Bearer ${token}`

      }

    });

  }

  return next(request).pipe(

    catchError((error: HttpErrorResponse) => {

      const esLogin = req.url.includes('/api/autenticacion/login');

      // TOKEN INVÁLIDO O SESIÓN NO AUTORIZADA
      if (error.status === 401 && !esLogin) {

        authService.logout();

        router.navigate(['/login']);

      }

      return throwError(() => error);

    })

  );

};


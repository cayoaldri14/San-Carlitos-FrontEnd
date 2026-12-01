
import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  // Obtener los roles permitidos para la ruta
  const rolesPermitidos = route.data['roles'] as string[];

  // Obtener el rol del usuario autenticado
  const rolUsuario = authService.obtenerRol();

  // Verificar autenticación y autorización
  if (
    authService.estaAutenticado() &&
    rolesPermitidos.includes(rolUsuario ?? '')
  ) {

    return true;

  }

  // Si no tiene permisos, enviar a acceso denegado
  return router.createUrlTree(['/acceso-denegado']);

};

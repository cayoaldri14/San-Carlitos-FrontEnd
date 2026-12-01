
import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],

  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  // Servicio de autenticación
  authService = inject(AuthService);

  // Estado del menú lateral
  menuAbierto = true;

  // Verificar si el usuario es administrador
  get esAdministrador(): boolean {
    return this.authService.tieneRol('Administrador');
  }

  // Abrir o cerrar el menú lateral
  alternarMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  // Cerrar sesión
  cerrarSesion(): void {
    this.authService.logout();
  }

}

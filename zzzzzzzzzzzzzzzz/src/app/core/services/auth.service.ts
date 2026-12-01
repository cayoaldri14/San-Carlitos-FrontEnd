import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environmen';
import { AuthResponse, AuthSession, LoginRequest } from '../models/auth.models';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private router = inject(Router);
  
  private readonly apiUrl = environment.apiUrl;

  private readonly storageKey = 'veterinaria_auth_session';

  private readonly sessionSignal = signal<AuthSession | null>(
    this.obtenerSesionAlmacenada()
  );

  readonly session = this.sessionSignal.asReadonly();

  readonly usuario = computed(() => this.sessionSignal());

  readonly estaAutenticado = computed(() => {
    const session = this.sessionSignal();

    return !!session &&
      !!session.accessToken &&
      new Date(session.expiresAtUtc).getTime() > Date.now();
  });

  constructor(
    private http: HttpClient
  ) {}

  // INICIAR SESIÓN
  login(datos: LoginRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/autenticacion/login`,
      datos
    ).pipe(
      tap(respuesta => {

        const sesion: AuthSession = {
          accessToken: respuesta.accessToken,
          tokenType: respuesta.tokenType,
          expiresAtUtc: respuesta.expiresAtUtc,
          usuarioId: respuesta.usuarioId,
          nombreUsuario: respuesta.nombreUsuario,
          rol: respuesta.rol
        };

        this.guardarSesion(sesion);

      })
    );
  }

  // GUARDAR SESIÓN
  private guardarSesion(sesion: AuthSession): void {

    if (typeof window !== 'undefined') {

      sessionStorage.setItem(
        this.storageKey,
        JSON.stringify(sesion)
      );

    }

    this.sessionSignal.set(sesion);
  }

  // RECUPERAR SESIÓN
  private obtenerSesionAlmacenada(): AuthSession | null {

    if (typeof window === 'undefined') {
      return null;
    }

    try {

      const datos = sessionStorage.getItem(this.storageKey);

      if (!datos) {
        return null;
      }

      const sesion = JSON.parse(datos) as AuthSession;

      if (
        !sesion.accessToken ||
        !sesion.expiresAtUtc ||
        new Date(sesion.expiresAtUtc).getTime() <= Date.now()
      ) {

        sessionStorage.removeItem(this.storageKey);

        return null;
      }

      return sesion;

    } catch {

      sessionStorage.removeItem(this.storageKey);

      return null;
    }
  }

  // OBTENER TOKEN
  obtenerToken(): string | null {

    if (!this.estaAutenticado()) {
      return null;
    }

    return this.sessionSignal()?.accessToken ?? null;
  }

  // OBTENER ROL
  obtenerRol(): string | null {

    return this.sessionSignal()?.rol ?? null;
  }

  // COMPROBAR ROL
  tieneRol(rol: string): boolean {

    return this.estaAutenticado() &&
      this.obtenerRol() === rol;
  }

  // CERRAR SESIÓN
  logout(): void {

    if (typeof window !== 'undefined') {

      sessionStorage.removeItem(this.storageKey);

    }

    this.sessionSignal.set(null);
    this.router.navigateByUrl('/login');


  }

  // DETERMINAR PÁGINA INICIAL SEGÚN ROL
  obtenerRutaInicial(): string {

    if (this.tieneRol('Administrador')) {
      return '/administracion';
    }

    if (this.obtenerRol() === 'usuario') {
      return '/mascotas';
    }

    return '/inicio';
  }

}

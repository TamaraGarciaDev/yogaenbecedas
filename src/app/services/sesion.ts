import { computed, inject, Service, signal } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/*
 * Credenciales TEMPORALES, solo mientras no exista el back.
 * Ojo: al estar en el front, cualquiera que mire el código descargado puede verlas.
 * Cuando haya back, la comprobación tiene que hacerse en el servidor y aquí solo
 * se guardará el token o la sesión que devuelva.
 */
const USUARIO = 'ShatKirpal';
const CONTRASENA = 'yogaenbecedas2026';

/** Clave en localStorage: se comparte entre pestañas (el acceso se abre en una ventana nueva) */
const CLAVE = 'yogaenbecedas:sesion';

@Service()
export class SesionService {
  private readonly _usuario = signal<string | null>(leerSesion());

  /** Nombre de quien ha iniciado sesión, o null si no hay sesión */
  readonly usuario = this._usuario.asReadonly();
  readonly activa = computed(() => this._usuario() !== null);

  constructor() {
    // Si se inicia o se cierra la sesión en otra pestaña, esta también se entera
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (evento) => {
        if (evento.key === CLAVE) {
          this._usuario.set(leerSesion());
        }
      });
    }
  }

  /** Devuelve true si el usuario y la contraseña son correctos */
  iniciar(usuario: string, contrasena: string): boolean {
    if (usuario !== USUARIO || contrasena !== CONTRASENA) {
      return false;
    }
    try {
      localStorage.setItem(CLAVE, usuario);
    } catch {
      // Sin almacenamiento (modo privado estricto): la sesión dura mientras no se recargue
    }
    this._usuario.set(usuario);
    return true;
  }

  cerrar(): void {
    try {
      localStorage.removeItem(CLAVE);
    } catch {
      // Nada que borrar
    }
    this._usuario.set(null);
  }
}

function leerSesion(): string | null {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
}

/** Solo deja pasar con la sesión iniciada; si no, lleva al acceso */
export const soloConSesion: CanActivateFn = () =>
  inject(SesionService).activa() || inject(Router).createUrlTree(['/acceso']);

/** Si ya hay sesión, el acceso lleva directamente a añadir novedades */
export const soloSinSesion: CanActivateFn = () =>
  !inject(SesionService).activa() || inject(Router).createUrlTree(['/publicar']);

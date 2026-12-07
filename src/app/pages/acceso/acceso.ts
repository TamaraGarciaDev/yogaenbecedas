import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SesionService } from '../../services/sesion';

/**
 * Acceso a la zona privada. No hay ningún enlace visible a esta página:
 * se llega al pulsar la silueta de Becedas del logo de la cabecera.
 */
@Component({
  imports: [],
  selector: 'app-acceso',
  host: { class: 'pagina' },
  styleUrl: './acceso.css',
  templateUrl: './acceso.html',
})
export class Acceso {
  private readonly sesion = inject(SesionService);
  private readonly router = inject(Router);

  protected readonly error = signal(false);

  protected entrar(evento: SubmitEvent): void {
    evento.preventDefault();

    const formulario = evento.target as HTMLFormElement;
    const datos = new FormData(formulario);
    const usuario = String(datos.get('usuario')).trim();
    const contrasena = String(datos.get('contrasena'));

    if (this.sesion.iniciar(usuario, contrasena)) {
      this.router.navigateByUrl('/publicar');
      return;
    }

    // Se vacía la contraseña y se vuelve a ella para reintentar
    const campoContrasena = formulario.elements.namedItem('contrasena') as HTMLInputElement;
    campoContrasena.value = '';
    campoContrasena.focus();
    this.error.set(true);
  }
}

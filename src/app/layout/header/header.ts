import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ENLACES } from '../enlaces';
import { Logo } from '../logo/logo';
import { SesionService } from '../../services/sesion';

@Component({
  imports: [RouterLink, RouterLinkActive, Logo],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    '(document:keydown.escape)': 'menuAbierto.set(false)',
  },
})
export class Header {
  private readonly router = inject(Router);
  protected readonly sesion = inject(SesionService);
  protected readonly enlaces = ENLACES;

  /** Menú desplegable en móvil */
  protected readonly menuAbierto = signal(false);

  /**
   * Acceso oculto: al pulsar el dibujo de la silueta se abre el acceso a la zona privada
   * en la misma ventana (con la sesión ya iniciada lleva directamente a "Añadir novedad").
   * El resto del logo no hace nada.
   */
  protected abrirAcceso(): void {
    this.menuAbierto.set(false);
    this.router.navigateByUrl('/acceso');
  }

  protected salir(): void {
    this.sesion.cerrar();
    this.menuAbierto.set(false);
    if (this.router.url.startsWith('/publicar')) {
      this.router.navigateByUrl('/');
    }
  }
}

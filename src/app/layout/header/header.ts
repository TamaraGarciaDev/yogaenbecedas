import { ViewportScroller } from '@angular/common';
import { Component, ElementRef, inject, signal } from '@angular/core';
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
    '(window:scroll)': 'alDesplazar()',
    '[class.desplazada]': 'desplazada()',
  },
})
export class Header {
  private readonly router = inject(Router);
  protected readonly sesion = inject(SesionService);
  protected readonly enlaces = ENLACES;

  /** Menú desplegable en móvil */
  protected readonly menuAbierto = signal(false);

  /** La página ya no está arriba del todo: la cabecera fija muestra una sombra suave */
  protected readonly desplazada = signal(false);

  constructor() {
    // Como la cabecera es fija, al ir a un ancla (/clases#horario-y-precio) se deja su hueco arriba
    const cabecera = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    inject(ViewportScroller).setOffset(() => [0, cabecera.offsetHeight + 16]);
  }

  /**
   * Acceso oculto: al pulsar el dibujo de la silueta se abre el acceso a la zona privada
   * en la misma ventana (con la sesión ya iniciada lleva directamente a "Añadir novedad").
   * El resto del logo no hace nada.
   */
  protected abrirAcceso(): void {
    this.menuAbierto.set(false);
    this.router.navigateByUrl('/acceso');
  }

  /** El nombre lleva al inicio; si ya se está en él, sube arriba del todo */
  protected irAlInicio(): void {
    this.menuAbierto.set(false);
    if (this.router.url.split('#')[0] === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  protected alDesplazar(): void {
    this.desplazada.set(window.scrollY > 4);
  }

  protected salir(): void {
    this.sesion.cerrar();
    this.menuAbierto.set(false);
    if (this.router.url.startsWith('/publicar')) {
      this.router.navigateByUrl('/');
    }
  }
}

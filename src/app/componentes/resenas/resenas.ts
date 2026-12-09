import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Aparecer } from '../../directivas/aparecer';

interface Resena {
  nombre: string;
  texto: string;
}

/** Opiniones de alumnas. Los saltos de línea del texto se respetan al mostrarlas. */
const RESENAS: Resena[] = [
  {
    nombre: 'Aurora',
    texto:
      'Gracias al Maestro Sat Kirpal Singh, he aprendido a inhalar paz y exhalar estrés.\n' +
      'Clases de yoga en plena naturaleza es un regalo que podemos disfrutar en mi pueblo.',
  },
  {
    nombre: 'Marichu',
    texto:
      'Feliz de tener yoga en mi pueblo. Pueblo rural, de la España vaciada.\n' +
      'El yoga nos aporta salud, ejercicio para estar activos y punto de convivencia.\n' +
      'Gracias Sat.',
  },
  {
    nombre: 'Gema',
    texto:
      'Llevamos un año haciendo yoga….. muy agradecida a Sat Kirpal Singh por darnos la oportunidad de ' +
      'practicarlo con un profesor como él.\n' +
      'Aunque somos un grupo pequeño él sigue al pie del cañón!!!!!\n' +
      'Gracias profe!!!',
  },
];

/** Cada cuánto pasa sola a la siguiente reseña */
const INTERVALO = 7000;

/**
 * Carrusel de reseñas. Avanza solo cada pocos segundos y además se puede pasar con las flechas,
 * los puntos, deslizando con el dedo (usa el scroll horizontal del navegador) o con el teclado.
 * Se detiene mientras el ratón está encima, unos segundos después de pasar una a mano,
 * o del todo con el botón de pausa.
 */
@Component({
  imports: [Aparecer],
  selector: 'app-resenas',
  styleUrl: './resenas.css',
  templateUrl: './resenas.html',
})
export class Resenas {
  protected readonly resenas = RESENAS;
  protected readonly actual = signal(0);
  /** Ratón encima: se para mientras se lee */
  protected readonly pausada = signal(false);
  /** Pausa elegida con el botón: no vuelve a moverse hasta pulsar de nuevo */
  protected readonly detenida = signal(false);

  private readonly pista = viewChild.required<ElementRef<HTMLElement>>('pista');
  private ultimaInteraccion = 0;
  private reducirMovimiento = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Con "reducir movimiento" sigue avanzando, pero cambia de golpe en lugar de deslizarse
      this.reducirMovimiento =
        typeof matchMedia === 'function' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;

      const temporizador = setInterval(() => {
        const reciente = Date.now() - this.ultimaInteraccion < INTERVALO;
        if (!this.pausada() && !this.detenida() && !reciente && !document.hidden) {
          this.mostrar(this.actual() + 1);
        }
      }, INTERVALO);
      destroyRef.onDestroy(() => clearInterval(temporizador));
    });
  }

  /** Cuando la persona elige una reseña (flechas, puntos o teclado) */
  protected ir(indice: number): void {
    this.ultimaInteraccion = Date.now();
    this.mostrar(indice);
  }

  /** Mantiene el punto activo al día también cuando se desliza con el dedo */
  protected alDesplazar(): void {
    const pista = this.pista().nativeElement;
    if (pista.clientWidth > 0) {
      this.actual.set(Math.round(pista.scrollLeft / pista.clientWidth));
    }
  }

  private mostrar(indice: number): void {
    const total = this.resenas.length;
    const destino = (indice + total) % total; // Tras la última vuelve a la primera
    const pista = this.pista().nativeElement;
    pista.scrollTo({
      left: destino * pista.clientWidth,
      behavior: this.reducirMovimiento ? 'auto' : 'smooth',
    });
    this.actual.set(destino);
  }
}

import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';

/**
 * Cuenta desde 0 hasta el número indicado cuando el elemento entra en pantalla.
 * El número final se escribe también en la plantilla, para que se vea aunque no haya animación:
 *
 *   <span [appContar]="20">20</span>
 */
@Directive({
  selector: '[appContar]',
})
export class Contar {
  readonly hasta = input.required<number>({ alias: 'appContar' });

  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (
        typeof IntersectionObserver === 'undefined' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }

      const duracion = 1600;
      let fotograma = 0;
      elemento.textContent = '0';

      const contar = (comienzo: number) => (ahora: number) => {
        const t = Math.min(1, (ahora - comienzo) / duracion);
        const suavizado = 1 - Math.pow(1 - t, 3); // Empieza rápido y se posa despacio
        elemento.textContent = String(Math.round(suavizado * this.hasta()));
        if (t < 1) {
          fotograma = requestAnimationFrame(contar(comienzo));
        }
      };

      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (entrada.isIntersecting) {
            observador.disconnect();
            fotograma = requestAnimationFrame((ahora) => contar(ahora)(ahora));
          }
        },
        { threshold: 0.6 },
      );

      observador.observe(elemento);
      destroyRef.onDestroy(() => {
        observador.disconnect();
        cancelAnimationFrame(fotograma);
        elemento.textContent = String(this.hasta());
      });
    });
  }
}

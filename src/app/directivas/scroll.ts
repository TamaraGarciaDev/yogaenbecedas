import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Publica en CSS cuánto se ha avanzado por la página desde que el elemento apareció en pantalla,
 * para animar cosas al ritmo del scroll (parallax, la serpiente que se dibuja…):
 *
 * - `--recorrido`: píxeles desplazados desde que el elemento asomó por abajo (o desde el principio
 *   de la página si ya estaba a la vista al cargar). Ej.: translate: 0 calc(var(--recorrido) * 0.1)
 * - `--progreso`: lo mismo de 0 a 1, completado tras desplazar algo más de media pantalla.
 *
 * Si la persona prefiere reducir el movimiento no se mueve nada y `--progreso` vale 1.
 */
@Directive({
  selector: '[appScroll]',
})
export class Scroll {
  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reducirMovimiento =
        typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducirMovimiento) {
        elemento.style.setProperty('--progreso', '1');
        return;
      }

      let inicio = 0;
      let pendiente = false;

      /** Posición en la que el elemento empieza a verse (offsetTop no se ve afectado por las animaciones) */
      const medir = () => {
        let arriba = 0;
        for (let nodo: HTMLElement | null = elemento; nodo; nodo = nodo.offsetParent as HTMLElement | null) {
          arriba += nodo.offsetTop;
        }
        inicio = Math.max(0, arriba - window.innerHeight);
      };

      const actualizar = () => {
        pendiente = false;
        const recorrido = Math.max(0, window.scrollY - inicio);
        const progreso = Math.min(1, recorrido / (window.innerHeight * 0.6));
        elemento.style.setProperty('--recorrido', `${recorrido}px`);
        elemento.style.setProperty('--progreso', String(progreso));
      };

      // Como mucho una actualización por fotograma
      const alDesplazar = () => {
        if (!pendiente) {
          pendiente = true;
          requestAnimationFrame(actualizar);
        }
      };

      const alRedimensionar = () => {
        medir();
        alDesplazar();
      };

      medir();
      actualizar();
      window.addEventListener('scroll', alDesplazar, { passive: true });
      window.addEventListener('resize', alRedimensionar);

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', alDesplazar);
        window.removeEventListener('resize', alRedimensionar);
      });
    });
  }
}

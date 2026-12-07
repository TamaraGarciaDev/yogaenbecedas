import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input, signal } from '@angular/core';

/**
 * Hace aparecer el elemento con un fundido suave cuando entra en pantalla al hacer scroll.
 * Los estilos están en src/animaciones.css (clases .aparecer y .visible).
 *
 * Uso:
 *   <section appAparecer>…</section>
 *   <article appAparecer="150">…</article>   (retraso en milisegundos, para escalonar elementos)
 */
@Directive({
  selector: '[appAparecer]',
  host: {
    class: 'aparecer',
    '[class.visible]': 'visible()',
    '[style.--retraso]': 'retraso() + "ms"',
  },
})
export class Aparecer {
  /** Retraso de la animación en milisegundos */
  readonly retraso = input(0, {
    alias: 'appAparecer',
    transform: (valor: unknown) => Number(valor) || 0,
  });

  protected readonly visible = signal(false);

  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Navegadores sin soporte (o entorno de pruebas): se muestra directamente
      if (typeof IntersectionObserver === 'undefined') {
        this.visible.set(true);
        return;
      }

      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (entrada.isIntersecting) {
            this.visible.set(true);
            observador.disconnect(); // Solo aparece una vez
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );

      observador.observe(elemento);
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }
}

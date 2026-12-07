import { booleanAttribute, Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-logo',
  styleUrl: './logo.css',
  templateUrl: './logo.html',
  host: { '[class.animado]': 'animado()' },
})
export class Logo {
  /** Dibuja la silueta al cargar la página (solo en la cabecera) */
  readonly animado = input(false, { transform: booleanAttribute });

  /** Al pulsar el dibujo de la silueta (la cabecera lo usa como acceso oculto a la zona privada) */
  readonly siluetaPulsada = output<MouseEvent>();
}

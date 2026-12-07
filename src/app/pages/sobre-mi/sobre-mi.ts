import { Component } from '@angular/core';
import { Aparecer } from '../../directivas/aparecer';
import { Scroll } from '../../directivas/scroll';

@Component({
  imports: [Aparecer, Scroll],
  selector: 'app-sobre-mi',
  // Sin "contenedor" en el host: la franja de presentación ocupa todo el ancho, como en inicio
  host: { class: 'pagina' },
  styleUrl: './sobre-mi.css',
  templateUrl: './sobre-mi.html',
})
export class SobreMi {}

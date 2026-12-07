import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Novedad } from '../../services/novedades';

/**
 * Tarjeta de una novedad. Se usa en la página de Novedades y en la vista previa
 * de "Añadir novedad", para que lo que se ve al escribir sea exactamente lo que se publica.
 *
 *   <article app-novedad [novedad]="novedad"></article>
 */
@Component({
  imports: [DatePipe],
  selector: 'article[app-novedad]',
  host: { '[class.con-imagen]': '!!novedad().imagen' },
  styleUrl: './novedad.css',
  templateUrl: './novedad.html',
})
export class NovedadTarjeta {
  readonly novedad = input.required<Novedad>();
}

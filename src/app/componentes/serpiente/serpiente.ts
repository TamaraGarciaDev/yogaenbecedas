import { Component } from '@angular/core';
import { Scroll } from '../../directivas/scroll';

/**
 * Serpiente de Kundalini (copia de public/img/serpiente.svg).
 * Va en línea, y no como <img>, para poder dibujarla al ritmo del scroll:
 * la energía sube enroscada por la columna y va encendiendo los chakras hasta la coronilla.
 */
@Component({
  selector: 'app-serpiente',
  hostDirectives: [Scroll],
  styleUrl: './serpiente.css',
  templateUrl: './serpiente.html',
})
export class Serpiente {}

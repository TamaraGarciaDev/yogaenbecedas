import { Component } from '@angular/core';
import { Aparecer } from '../../directivas/aparecer';

/** Círculo de respiración guiada: crece al inspirar (4 s) y se encoge al espirar (4 s). */
@Component({
  imports: [Aparecer],
  selector: 'app-respiracion',
  styleUrl: './respiracion.css',
  templateUrl: './respiracion.html',
})
export class Respiracion {}

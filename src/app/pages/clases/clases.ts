import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Aparecer } from '../../directivas/aparecer';
import { Contar } from '../../directivas/contar';

@Component({
  imports: [RouterLink, Aparecer, Contar],
  selector: 'app-clases',
  // Sin "contenedor" en el host: la franja de cabecera ocupa todo el ancho, como en inicio
  host: { class: 'pagina' },
  styleUrl: './clases.css',
  templateUrl: './clases.html',
})
export class Clases {}

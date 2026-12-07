import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NovedadesService } from '../../services/novedades';
import { Aparecer } from '../../directivas/aparecer';
import { NovedadTarjeta } from '../../componentes/novedad/novedad';

@Component({
  imports: [RouterLink, Aparecer, NovedadTarjeta],
  selector: 'app-novedades',
  // Sin "contenedor" en el host: la franja de cabecera ocupa todo el ancho, como en inicio
  host: { class: 'pagina' },
  styleUrl: './novedades.css',
  templateUrl: './novedades.html',
})
export class Novedades {
  protected readonly novedades = inject(NovedadesService).todas;
}

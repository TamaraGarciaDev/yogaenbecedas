import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NovedadesService } from '../../services/novedades';
import { Aparecer } from '../../directivas/aparecer';
import { Scroll } from '../../directivas/scroll';
import { Serpiente } from '../../componentes/serpiente/serpiente';
import { Resenas } from '../../componentes/resenas/resenas';

@Component({
  imports: [RouterLink, DatePipe, Aparecer, Scroll, Serpiente, Resenas],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly novedades = inject(NovedadesService);

  /** Las tres más recientes, para el acceso rápido de la portada */
  protected readonly ultimasNovedades = computed(() => this.novedades.todas().slice(0, 3));
}

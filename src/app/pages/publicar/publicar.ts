import { Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Novedad, NovedadesService } from '../../services/novedades';
import { SesionService } from '../../services/sesion';
import { NovedadTarjeta } from '../../componentes/novedad/novedad';
import { reducirImagen } from '../../utilidades/imagen';

type Estado = { tipo: 'publicada'; id: string } | { tipo: 'error'; texto: string } | null;

/** Fecha de hoy en formato AAAA-MM-DD (hora local) */
function hoy(): string {
  const ahora = new Date();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

const CAMPOS_VACIOS = { fecha: '', titulo: '', subtitulo: '', contenido: '' };

/** Zona privada: formulario para añadir novedades (solo con la sesión iniciada). */
@Component({
  imports: [DatePipe, RouterLink, NovedadTarjeta],
  selector: 'app-publicar',
  host: { class: 'pagina' },
  styleUrl: './publicar.css',
  templateUrl: './publicar.html',
})
export class Publicar {
  private readonly novedades = inject(NovedadesService);
  private readonly sesion = inject(SesionService);
  private readonly router = inject(Router);

  protected readonly hoy = hoy();
  protected readonly publicadas = this.novedades.publicadas;

  protected readonly campos = signal({ ...CAMPOS_VACIOS, fecha: this.hoy });
  protected readonly imagen = signal<string | null>(null);
  protected readonly procesandoImagen = signal(false);
  protected readonly estado = signal<Estado>(null);

  /** Cómo quedará la tarjeta: se actualiza mientras se escribe */
  protected readonly vistaPrevia = computed<Novedad>(() => {
    const campos = this.campos();
    return {
      id: 'vista-previa',
      fecha: campos.fecha || this.hoy,
      titulo: campos.titulo || 'Título de la novedad',
      subtitulo: campos.subtitulo,
      contenido: campos.contenido || 'Aquí aparecerá el contenido de la publicación.',
      imagen: this.imagen() ?? undefined,
    };
  });

  constructor() {
    // Si se cierra la sesión (también desde otra pestaña), se sale de la zona privada
    effect(() => {
      if (!this.sesion.activa()) {
        this.router.navigateByUrl('/');
      }
    });
  }

  protected leerCampos(formulario: HTMLFormElement): void {
    const datos = new FormData(formulario);
    this.campos.set({
      fecha: String(datos.get('fecha') ?? ''),
      titulo: String(datos.get('titulo') ?? '').trim(),
      subtitulo: String(datos.get('subtitulo') ?? '').trim(),
      contenido: String(datos.get('contenido') ?? '').trim(),
    });
  }

  protected async elegirImagen(campo: HTMLInputElement): Promise<void> {
    const archivo = campo.files?.[0];
    if (!archivo) {
      this.imagen.set(null);
      return;
    }
    if (!archivo.type.startsWith('image/')) {
      campo.value = '';
      this.estado.set({ tipo: 'error', texto: 'El archivo elegido no es una imagen.' });
      return;
    }

    this.procesandoImagen.set(true);
    try {
      this.imagen.set(await reducirImagen(archivo));
      this.estado.set(null);
    } catch {
      campo.value = '';
      this.imagen.set(null);
      this.estado.set({ tipo: 'error', texto: 'No se ha podido leer la imagen. Prueba con otra.' });
    } finally {
      this.procesandoImagen.set(false);
    }
  }

  protected quitarImagen(campo: HTMLInputElement): void {
    campo.value = '';
    this.imagen.set(null);
  }

  protected publicar(evento: SubmitEvent): void {
    evento.preventDefault();
    const formulario = evento.target as HTMLFormElement;
    this.leerCampos(formulario);
    const { fecha, titulo, subtitulo, contenido } = this.campos();

    try {
      const novedad = this.novedades.publicar({
        fecha,
        titulo,
        subtitulo: subtitulo || undefined,
        contenido,
        imagen: this.imagen() ?? undefined,
      });

      // El evento reset borra el aviso, así que se muestra después de vaciar el formulario
      formulario.reset();
      this.estado.set({ tipo: 'publicada', id: novedad.id });
    } catch {
      this.estado.set({
        tipo: 'error',
        texto:
          'No se ha podido guardar: no queda espacio en este navegador. Prueba sin imagen o borra alguna publicación antigua.',
      });
    }
  }

  /** Al vaciar el formulario (botón "Limpiar" o tras publicar) */
  protected alVaciar(): void {
    this.campos.set({ ...CAMPOS_VACIOS, fecha: this.hoy });
    this.imagen.set(null);
    this.estado.set(null);
  }

  protected eliminar(novedad: Novedad): void {
    if (confirm(`¿Eliminar «${novedad.titulo}»? No se puede deshacer.`)) {
      this.novedades.eliminar(novedad.id);
    }
  }
}

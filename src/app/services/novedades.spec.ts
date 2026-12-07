import { TestBed } from '@angular/core/testing';
import { NovedadesService } from './novedades';

describe('NovedadesService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('añade lo publicado a las novedades, ordenado por fecha', () => {
    const servicio = TestBed.inject(NovedadesService);
    const antes = servicio.todas().length;

    const nueva = servicio.publicar({
      fecha: '2027-01-15',
      titulo: 'Taller de Año Nuevo',
      subtitulo: 'Empezamos el año respirando',
      contenido: 'Texto',
    });

    expect(nueva.id).toMatch(/^taller-de-ano-nuevo-/);
    expect(servicio.todas().length).toBe(antes + 1);
    expect(servicio.todas()[0]).toEqual(nueva);
  });

  it('lo publicado se conserva al recargar la página', () => {
    TestBed.inject(NovedadesService).publicar({
      fecha: '2027-01-15',
      titulo: 'Guardada',
      contenido: 'Texto',
    });

    // Simula una recarga: un servicio nuevo que lee lo guardado en el navegador
    TestBed.resetTestingModule();
    const recargado = TestBed.inject(NovedadesService);

    expect(recargado.publicadas().map((n) => n.titulo)).toEqual(['Guardada']);
  });

  it('se puede eliminar una novedad publicada', () => {
    const servicio = TestBed.inject(NovedadesService);
    const nueva = servicio.publicar({ fecha: '2027-01-15', titulo: 'Borrar', contenido: 'x' });

    servicio.eliminar(nueva.id);

    expect(servicio.publicadas()).toEqual([]);
    expect(servicio.todas().some((n) => n.id === nueva.id)).toBe(false);
  });
});

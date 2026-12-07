import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';
import { Clases } from '../clases/clases';

describe('Inicio', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('el botón "Ver horarios y precios" lleva a la zona de horario y precio de Clases', async () => {
    const inicio = TestBed.createComponent(Inicio);
    await inicio.whenStable();
    const enlace = (inicio.nativeElement as HTMLElement).querySelector('a.kundalini-enlace');
    expect(enlace?.getAttribute('href')).toBe('/clases#horario-y-precio');

    const clases = TestBed.createComponent(Clases);
    await clases.whenStable();
    expect((clases.nativeElement as HTMLElement).querySelector('#horario-y-precio')).not.toBeNull();
  });
});

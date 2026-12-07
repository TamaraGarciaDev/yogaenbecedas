import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { SesionService, soloConSesion, soloSinSesion } from './sesion';

describe('SesionService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('solo acepta el usuario y la contraseña correctos', () => {
    const sesion = TestBed.inject(SesionService);

    expect(sesion.iniciar('ShatKirpal', 'otra')).toBe(false);
    expect(sesion.iniciar('shatkirpal', 'yogaenbecedas2026')).toBe(false);
    expect(sesion.activa()).toBe(false);

    expect(sesion.iniciar('ShatKirpal', 'yogaenbecedas2026')).toBe(true);
    expect(sesion.activa()).toBe(true);
    expect(sesion.usuario()).toBe('ShatKirpal');
  });

  it('cerrar la sesión la borra también del navegador', () => {
    const sesion = TestBed.inject(SesionService);
    sesion.iniciar('ShatKirpal', 'yogaenbecedas2026');

    sesion.cerrar();

    expect(sesion.activa()).toBe(false);
    expect(localStorage.length).toBe(0);
  });

  it('"Añadir novedad" solo es accesible con la sesión iniciada', () => {
    const sesion = TestBed.inject(SesionService);
    const router = TestBed.inject(Router);
    const comprobar = (guarda: typeof soloConSesion) =>
      TestBed.runInInjectionContext(() => guarda({} as never, {} as never));

    const sinSesion = comprobar(soloConSesion) as UrlTree;
    expect(router.serializeUrl(sinSesion)).toBe('/acceso');
    expect(comprobar(soloSinSesion)).toBe(true);

    sesion.iniciar('ShatKirpal', 'yogaenbecedas2026');

    expect(comprobar(soloConSesion)).toBe(true);
    expect(router.serializeUrl(comprobar(soloSinSesion) as UrlTree)).toBe('/publicar');
  });
});

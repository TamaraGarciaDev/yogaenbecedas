import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Acceso } from './acceso';
import { SesionService } from '../../services/sesion';

describe('Acceso', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function entrarCon(usuario: string, contrasena: string) {
    const fixture = TestBed.createComponent(Acceso);
    await fixture.whenStable();
    const elemento: HTMLElement = fixture.nativeElement;
    const form = elemento.querySelector('form') as HTMLFormElement;
    (form.elements.namedItem('usuario') as HTMLInputElement).value = usuario;
    (form.elements.namedItem('contrasena') as HTMLInputElement).value = contrasena;
    form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();
    return elemento;
  }

  it('con los datos correctos inicia sesión y lleva a "Añadir novedad"', async () => {
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);

    await entrarCon('ShatKirpal', 'yogaenbecedas2026');

    expect(TestBed.inject(SesionService).activa()).toBe(true);
    expect(navegar).toHaveBeenCalledWith('/publicar');
  });

  it('con datos incorrectos muestra un aviso y no inicia sesión', async () => {
    const elemento = await entrarCon('ShatKirpal', 'mal');

    expect(TestBed.inject(SesionService).activa()).toBe(false);
    expect(elemento.querySelector('.error')?.textContent).toContain('incorrectos');
  });
});

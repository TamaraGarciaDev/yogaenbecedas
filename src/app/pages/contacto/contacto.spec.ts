import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

describe('Contacto', () => {
  async function crearFormulario() {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();

    const elemento: HTMLElement = fixture.nativeElement;
    const form = elemento.querySelector('form') as HTMLFormElement;
    const nombre = form.elements.namedItem('nombre') as HTMLInputElement;
    const email = form.elements.namedItem('email') as HTMLInputElement;
    const mensaje = form.elements.namedItem('mensaje') as HTMLTextAreaElement;
    nombre.value = 'Ana';
    email.value = 'ana@ejemplo.com';
    mensaje.value = '¿Hay clase el lunes?';

    const enviar = async () => {
      form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
      await fixture.whenStable();
    };

    return { elemento, form, nombre, email, mensaje, enviar, fixture };
  }

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('abre Gmail con el mensaje ya redactado', async () => {
    const abrir = vi.spyOn(window, 'open').mockReturnValue(null);
    const { elemento, enviar } = await crearFormulario();

    await enviar();

    const url = new URL(abrir.mock.calls[0][0] as string);
    expect(url.hostname).toBe('mail.google.com');
    expect(url.searchParams.get('to')).toBe('yogaenbecedas@gmail.com');
    expect(url.searchParams.get('su')).toBe('Consulta de Ana desde la web');
    expect(url.searchParams.get('body')).toBe('¿Hay clase el lunes?\n\nAna\nana@ejemplo.com');
    expect(elemento.querySelector('.aviso')?.textContent).toContain('revísalo');
  });

  it('vacía el formulario después de abrir Gmail', async () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    const { nombre, email, mensaje, enviar } = await crearFormulario();

    await enviar();

    expect([nombre.value, email.value, mensaje.value]).toEqual(['', '', '']);
  });

  it('el botón Limpiar borra los campos y el aviso', async () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    const { elemento, form, nombre, enviar, fixture } = await crearFormulario();

    await enviar();
    nombre.value = 'Otro nombre';
    (elemento.querySelector('button[type="reset"]') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(form.querySelector('button[type="reset"]')?.textContent).toContain('Limpiar');
    expect(nombre.value).toBe('');
    expect(elemento.querySelector('.aviso')?.textContent?.trim()).toBe('');
  });
});

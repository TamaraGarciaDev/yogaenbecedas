import { Component, signal } from '@angular/core';
import { Aparecer } from '../../directivas/aparecer';

const CORREO = 'yogaenbecedas@gmail.com';

@Component({
  imports: [Aparecer],
  selector: 'app-contacto',
  // Sin "contenedor" en el host: la franja de cabecera ocupa todo el ancho, como en inicio
  host: { class: 'pagina' },
  styleUrl: './contacto.css',
  templateUrl: './contacto.html',
})
export class Contacto {
  protected readonly correoAbierto = signal(false);

  /** Abre Gmail con el mensaje ya redactado: la web no envía nada por sí misma. */
  protected enviar(evento: SubmitEvent): void {
    evento.preventDefault();

    const formulario = evento.target as HTMLFormElement;
    const datos = new FormData(formulario);
    const nombre = String(datos.get('nombre')).trim();
    const email = String(datos.get('email')).trim();
    const mensaje = String(datos.get('mensaje')).trim();

    const asunto = encodeURIComponent(`Consulta de ${nombre} desde la web`);
    const cuerpo = encodeURIComponent(`${mensaje}\n\n${nombre}\n${email}`);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${CORREO}&su=${asunto}&body=${cuerpo}`,
      '_blank',
      'noopener',
    );

    // El evento reset oculta el aviso, así que se muestra después de vaciar el formulario
    formulario.reset();
    this.correoAbierto.set(true);
  }
}

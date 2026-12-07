import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { SobreMi } from './pages/sobre-mi/sobre-mi';
import { Clases } from './pages/clases/clases';
import { Novedades } from './pages/novedades/novedades';
import { Contacto } from './pages/contacto/contacto';
import { Acceso } from './pages/acceso/acceso';
import { Publicar } from './pages/publicar/publicar';
import { soloConSesion, soloSinSesion } from './services/sesion';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Yoga en Becedas' },
  { path: 'sobre-mi', component: SobreMi, title: 'Sobre mí | Yoga en Becedas' },
  { path: 'clases', component: Clases, title: 'Clases | Yoga en Becedas' },
  { path: 'novedades', component: Novedades, title: 'Novedades | Yoga en Becedas' },
  { path: 'contacto', component: Contacto, title: 'Contacto | Yoga en Becedas' },

  // Zona privada (sin enlace visible: se entra pulsando la silueta del logo)
  {
    path: 'acceso',
    component: Acceso,
    title: 'Acceso | Yoga en Becedas',
    canActivate: [soloSinSesion],
  },
  {
    path: 'publicar',
    component: Publicar,
    title: 'Añadir novedad | Yoga en Becedas',
    canActivate: [soloConSesion],
  },

  { path: '**', redirectTo: '' },
];

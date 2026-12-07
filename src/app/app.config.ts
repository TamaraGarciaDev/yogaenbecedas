import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Permite ir directamente a una novedad concreta (/novedades#id) y vuelve arriba al cambiar de página
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Fundido suave al cambiar de página (los estilos están en src/animaciones.css)
      withViewTransitions(),
    ),
  ],
};

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        // Sem animação de página ao abrir/fechar o painel de um curso
        onViewTransitionCreated: ({ transition, from, to }) => {
          const path = (s: typeof from) => s.firstChild?.routeConfig?.path ?? '';
          if (path(from) === 'cursos' && path(to) === 'cursos') transition.skipTransition();
        },
      }),
    ),
  ],
};

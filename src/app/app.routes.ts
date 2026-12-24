import { Routes } from '@angular/router';

const TITLE = 'Daniel Tomazi';

export const routes: Routes = [
  {
    path: '',
    title: `${TITLE} · Certificações`,
    loadComponent: () => import('./features/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'cursos',
    title: `Cursos · ${TITLE}`,
    loadComponent: () => import('./features/courses/courses-page').then((m) => m.CoursesPage),
    children: [
      {
        path: ':slug',
        loadComponent: () =>
          import('./features/courses/course-drawer/course-drawer').then((m) => m.CourseDrawer),
      },
    ],
  },
  {
    path: 'trilhas',
    title: `Trilhas · ${TITLE}`,
    loadComponent: () => import('./features/tracks/tracks-page').then((m) => m.TracksPage),
  },
  {
    path: 'trilhas/:id',
    title: `Trilha · ${TITLE}`,
    loadComponent: () =>
      import('./features/tracks/track-detail/track-detail-page').then((m) => m.TrackDetailPage),
  },
  {
    path: 'jornada',
    title: `Jornada · ${TITLE}`,
    loadComponent: () => import('./features/journey/journey-page').then((m) => m.JourneyPage),
  },
  {
    path: '**',
    title: `Página não encontrada · ${TITLE}`,
    loadComponent: () => import('./features/not-found/not-found-page').then((m) => m.NotFoundPage),
  },
];

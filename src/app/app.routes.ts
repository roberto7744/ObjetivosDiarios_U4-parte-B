import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePage),
    pathMatch: 'full',
  },
  {
    path: 'editar',
    loadComponent: () =>
      import('./pages/editar/editar.page').then((m) => m.EditarPage),
  },
  {
    path: 'resumen',
    loadComponent: () =>
      import('./pages/resumen/resumen.page').then((m) => m.ResumenPage),
  },
  {
  path: 'crear-objetivo',
  loadComponent: () =>
    import('./pages/crear-objetivo/crear-objetivo.page')
      .then(m => m.CrearObjetivoPage),
  },
  {
  path: 'editar/:id',
  loadComponent: () =>
    import('./pages/editar-objetivo/editar-objetivo.page').then(m => m.EditarObjetivoPage),
  },
  {
  path: 'editar/:id',
  loadComponent: () =>
    import('./pages/editar/editar.page').then(m => m.EditarPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'otrapagina',
    loadComponent: () => import('./pages/otrapagina/otrapagina.page').then( m => m.OtrapaginaPage)
  },
  {
    path: 'ricky',
    loadComponent: () => import('./pages/ricky/ricky.page').then( m => m.RickyPage)
  },
  {
    path: 'ricky-dead',
  loadComponent: () => import('./pages/rick-dead/rick-dead.page').then( m => m.RickDeadPage)
  },
];

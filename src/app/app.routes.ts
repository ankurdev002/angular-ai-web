import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/root/root.component').then((m) => m.RootComponent),
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
  },
];

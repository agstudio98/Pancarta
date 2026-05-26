import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/Home').then(m => m.Home) },
  { path: 'catalog', loadComponent: () => import('./pages/Catalog').then(m => m.Catalog) },
  { path: 'support', loadComponent: () => import('./pages/Support').then(m => m.Support) },
  { path: 'user', loadComponent: () => import('./pages/user/User').then(m => m.User) },
  { path: '**', redirectTo: '' }
];
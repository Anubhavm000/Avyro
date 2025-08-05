import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./role-list/role-list.component').then(m => m.RoleListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./role-form/role-form.component').then(m => m.RoleFormComponent)
  }
];

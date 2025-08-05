import { Routes } from '@angular/router';
import { permissionGuard } from './core/permission.guards';
import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard,permissionGuard],
    data: { page: 'dashboard' },
    children :[
    {
      path: 'users',
      loadChildren: () => import('./features/users/users.routes').then(m => m.routes),
      canActivate: [permissionGuard],
      data: { page: 'users' }
    },
    {
      path: 'roles',
      loadChildren: () => import('./features/roles/roles.routes').then(m => m.routes),
      canActivate: [permissionGuard],
      data: { page: 'roles' }
    }
  ]
  },
   {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];

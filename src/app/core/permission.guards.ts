import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const permissionGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const requiredPage = route.data['page'] as string;

  if (auth.hasPagePermission(requiredPage)) {
    return true;
  }

  router.navigate(['/dashboard']);
  return false;
};

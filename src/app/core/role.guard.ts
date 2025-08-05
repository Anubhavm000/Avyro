import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const roleGuard: CanActivateFn = () => {
  
  const auth = inject(AuthService);
  const router = inject(Router);

  // if(auth.getRole() === "Admin"){
  //   return true;
  // }

  router.navigate(['/dashboard']);
  return false;
};

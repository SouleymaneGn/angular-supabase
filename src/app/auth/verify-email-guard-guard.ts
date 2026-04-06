import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';

export const verifyEmailGuardGuard: CanActivateFn = (route, state) => {
  const email = localStorage.getItem('email');
  const router = inject(Router)
  if (!email) {
    void router.navigate(['/auth/signup']);
    return false;
  }
  return true;
};

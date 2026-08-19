import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);

  const user = localStorage.getItem('user');

  if (!user) {
    router.navigate(['/login']);
    return false;
  }
  const loggedInUser = JSON.parse(user);

  if (loggedInUser.role === 'admin') {
    return true;
  }
  router.navigate(['/user/dashboard']);
  return false;
};
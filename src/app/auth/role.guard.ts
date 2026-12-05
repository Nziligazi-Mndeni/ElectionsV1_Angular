import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const roleGuard: CanActivateFn = route => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const role = route.data['role'] as string;
  if (auth.hasRole(role)) {
    return true;
  }
  void router.navigate([role === 'voter' ? '/voter-login' : '/staff-login']);
  return false;
};

import { PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

export const agentGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);
  const tokenStorage = inject(TokenStorageService);
  const router = inject(Router);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (!tokenStorage.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  return tokenStorage.getRole() === 'AGENT' ? true : router.createUrlTree(['/']);
};

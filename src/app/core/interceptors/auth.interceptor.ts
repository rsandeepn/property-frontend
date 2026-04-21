import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenStorageService } from '../services/token-storage.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const tokenStorage = inject(TokenStorageService);
  const token = tokenStorage.getAccessToken();
  const tokenType = tokenStorage.getTokenType() || 'Bearer';

  const isPublicAuth =
    req.url.includes('/api/auth/login') ||
    req.url.includes('/api/agent/register') ||
    req.url.includes('/api/public/');

  if (!token || isPublicAuth) {
    return next(req);
  }

  const authorization = token.startsWith(`${tokenType} `) ? token : `${tokenType} ${token}`;

  const cloned = req.clone({
    setHeaders: {
      Authorization: authorization,
    },
  });

  return next(cloned);
};

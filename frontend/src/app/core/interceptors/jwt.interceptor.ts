import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  let cloned = req;
  if (token && req.url.includes('/api/admin')) {
    cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(cloned).pipe(
    catchError((err) => {
      if ((err.status === 401 || err.status === 403) && req.url.includes('/api/admin')) {
        authService.logout();
        router.navigate(['/admin/login']);
      }
      return throwError(() => err);
    })
  );
};

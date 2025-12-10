import { HttpInterceptorFn } from '@angular/common/http';
import { UserService } from '../user-service';
import { inject } from '@angular/core';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  // Requêtes pour authentification
  if (req.url == 'http://localhost:8080/api/users/auth/') {
    return next(req);
  }
  // Jeton après authentification pour autorisation vers les requêtes produits ...
  if (localStorage.getItem('token')) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    return next(cloned);
  }
  return next(req);
};

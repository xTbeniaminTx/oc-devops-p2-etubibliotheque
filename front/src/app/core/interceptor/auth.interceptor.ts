import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../service/user.service';

// ajoute le token à chaque appel de l'api : le filtre JWT du back le vérifie
// pas de token (avant le login) : la requête part telle quelle
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(UserService).getToken();
  if (!token) {
    return next(req);
  }
  // une requête Angular ne se modifie pas : on la copie avec l'en-tête en plus
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};

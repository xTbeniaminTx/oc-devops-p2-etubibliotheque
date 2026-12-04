import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../service/user.service';

// page réservée aux agents connectés : sans token, retour à la page de login
export const authGuard: CanActivateFn = () => {
    const userService = inject(UserService);
    const router = inject(Router);
    return userService.isLoggedIn() ? true : router.createUrlTree(['/login']);
};

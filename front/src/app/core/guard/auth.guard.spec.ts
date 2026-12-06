import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { authGuard } from './auth.guard';

describe('authGuard', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    sessionStorage.clear();
  });

  // FU10 : un agent connecté accède à la page
  it('should let a logged in agent through', () => {
    // GIVEN
    sessionStorage.setItem('token', 'fake-token');

    // WHEN
    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));

    // THEN
    expect(result).toBe(true);
  });
});

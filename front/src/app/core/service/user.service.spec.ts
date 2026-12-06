import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import {provideHttpClient} from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Register } from '../models/Register';
import { Login } from '../models/Login';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
    sessionStorage.clear();
  });

  afterEach(() => {
    // aucune requête ne doit rester sans réponse
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // FU1 : inscription d'un agent
  it('should send the agent to /api/register', () => {
    // GIVEN
    const user: Register = { firstName: 'Jean', lastName: 'Dupont', login: 'jdupont', password: 'secret' };

    // WHEN
    service.register(user).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/register');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(user);
    req.flush({});
  });

  // FU2 : connexion, le token est rangé dans le sessionStorage
  it('should store the token after login', () => {
    // GIVEN
    const credentials: Login = { login: 'jdupont', password: 'secret' };

    // WHEN
    service.login(credentials).subscribe();

    // THEN
    const req = httpMock.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);
    req.flush('fake-token');
    expect(sessionStorage.getItem('token')).toBe('fake-token');
  });

  // FU3 : un token présent veut dire agent connecté
  it('should be logged in when a token is stored', () => {
    // GIVEN
    sessionStorage.setItem('token', 'fake-token');

    // WHEN
    const loggedIn = service.isLoggedIn();

    // THEN
    expect(loggedIn).toBe(true);
  });
});

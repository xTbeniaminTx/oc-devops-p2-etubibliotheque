import { Injectable } from '@angular/core';
import { Register } from '../models/Register';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Login } from '../models/Login';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly tokenKey = 'token';

  constructor(private httpClient: HttpClient) { }

  register(user: Register): Observable<Object> {
    return this.httpClient.post('/api/register', user);
  }

  // le back renvoie le token en texte brut, pas en JSON
  // il est gardé dans le sessionStorage : effacé à la fermeture de l'onglet
  login(credentials: Login): Observable<string> {
    return this.httpClient.post('/api/login', credentials, { responseType: 'text' })
      .pipe(tap(token => sessionStorage.setItem(this.tokenKey, token)));;
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

}

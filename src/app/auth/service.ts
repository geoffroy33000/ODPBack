import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Token } from '@angular/compiler';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  url: string = "http://localhost:8080/users";
  http = inject(HttpClient)
  findByPseudoAndPassword(user: User): Observable<Token> {
    return this.http.post<Token>(this.url, user);
  }
}

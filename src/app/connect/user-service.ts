import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Token } from '@angular/compiler';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  url: string = 'http://localhost:8080/api/users/auth/';
  http = inject(HttpClient);
  save(user: User): Observable<User>{
    return this.http.post<User>(this.url+"register", user)
  }
  findByPseudoAndPassword(user: User): Observable<Token> {
    return this.http.post<Token>(this.url+"login", user);
  }
}

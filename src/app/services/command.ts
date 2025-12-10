import { Injectable } from '@angular/core';
import { GenericService } from './generic';
import { HttpClient } from '@angular/common/http';
import { Command } from '../models/command';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CommandService extends GenericService<Command> {
  constructor(http: HttpClient) {
    super(http, '/commands');
  }

  findByUserId(userId: number) {
    return this.http.get<Command[]>(`${environment.BACKEND_URL}${this.path}/user/${userId}`);
  }

}

import { Injectable } from '@angular/core';
import {User} from '../models/user';
import {GenericService} from './generic';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserAdminService extends GenericService<User> {
  constructor(http: HttpClient) {
    super(http, '/users');
  }
}

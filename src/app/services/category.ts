import { Injectable } from '@angular/core';
import {Category} from '../models/category';
import {GenericService} from './generic';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CategoryService extends GenericService<Category> {
  constructor(http: HttpClient) {
    super(http, '/categories');
  }

}

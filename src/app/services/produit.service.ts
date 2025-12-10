import { Injectable } from '@angular/core';
import {GenericService} from './generic';
import {Product} from '../models/product';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProduitService extends GenericService<Product> {
  constructor(http: HttpClient) {
    super(http, '/products');
  }
}

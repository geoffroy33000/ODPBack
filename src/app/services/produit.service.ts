import { Injectable } from '@angular/core';
import {GenericService} from './generic';
import {Product} from '../models/product';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProduitService extends GenericService<Product> {
  constructor(http: HttpClient) {
    super(http, '/products');
  }
    findByCategory(category: string): Observable<Product[]> {
      return this.http.get<Product[]>(`${environment.BACKEND_URL}${this.path}/search/category/${category}`)
    }
}

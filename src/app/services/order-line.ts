import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { OrderLine } from '../models/order-line';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderLineService {
  path = '/panier'

  constructor(private http: HttpClient) {
  }

  findAll(): Observable<OrderLine[]> {
    return this.http.get<OrderLine[]>(environment.BACKEND_URL + this.path)
  }

  findById(commandId: number, productId: number): Observable<OrderLine> {
    return this.http.get<OrderLine>(`${environment.BACKEND_URL}${this.path}/${commandId}/${productId}`)
  }

  save(orderLine: OrderLine): Observable<OrderLine> {
    return this.http.post<OrderLine>(environment.BACKEND_URL + this.path, orderLine)
  }

  update(orderLine: OrderLine): Observable<OrderLine> {
    return this.http.put<OrderLine>(`${environment.BACKEND_URL}${this.path}/${orderLine.commandId}/${orderLine.product.id}`, orderLine)
  }

  remove(commandId: number, productId: number): Observable<void> {
    return this.http.delete<void>(`${environment.BACKEND_URL}${this.path}/${commandId}/${productId}`)
  }
}

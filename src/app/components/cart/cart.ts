import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { OrderLine } from '../../models/order-line';
import { selectOrderLines } from '../../stores/cart/cart.selector';
import { clear, load, remove, updateQuantity } from '../../stores/cart/cart.action';
import { OrderLineService } from '../../services/order-line';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  orderlines = signal<OrderLine[]>([]);

  olService = inject(OrderLineService)

  constructor(private store: Store) {
    store.select(selectOrderLines).subscribe(res => {
      this.orderlines.set(res);
    })
  }
  // ngOnInit(): void {
  //   this.olService.findAll().subscribe({
  //     next: res => {
  //       console.log(res);
        
  //       this.store.dispatch(load({ orderLines: res }));
  //       this.store.select(selectOrderLines).subscribe(res => {
  //         this.orderlines.set(res);
  //       })
  //     },
  //     error: err => {
  //       console.log(err);
  //     }
  //   })
  // }

  



  removeOrderLine(productId: number) {
    this.store.dispatch(remove({ productId }));
  }

  updateQuantity(productId: number, quantity: number) {
    this.store.dispatch(updateQuantity({ productId, quantity }));
  }

  clear() {
    this.store.dispatch(clear())
  }
}

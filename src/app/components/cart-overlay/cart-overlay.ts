import { Component } from '@angular/core';
import { OrderLine } from '../../models/order-line';
import { Store } from '@ngrx/store';
import { selectOrderLines } from '../../stores/cart/cart.selector';
import { clear, remove, updateQuantity } from '../../stores/cart/cart.action';

@Component({
  selector: 'app-cart-overlay',
  imports: [],
  templateUrl: './cart-overlay.html',
  styleUrl: './cart-overlay.css',
})
export class CartOverlay {
  orderlines: OrderLine[] = [];

  constructor(private store: Store) {
    store.select(selectOrderLines).subscribe(res => {
      this.orderlines = res;
    })
  }

  removeOrderLine(productId: number) {
    this.store.dispatch(remove({ productId }) );
  }

  updateQuantity(productId: number, quantity: number) {
    this.store.dispatch(updateQuantity({ productId, quantity }));
  }

  clear() {
    this.store.dispatch(clear())
  }
}

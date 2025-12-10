import {Component, inject, input, OnInit, signal} from '@angular/core';
import {ProduitService} from '../../services/produit.service';
import {Product} from '../../models/product';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  imports: [FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent implements OnInit {
  //@Input() id=0;
  id = input<number>(0)
  produit = signal<Product>(
    {
      id: 0,
      name: '',
      description: '',
      composition: '',
      idealFor: '',
      theLittleExtra: '',
      category: [],
      weight: 0,
      price: 0,
      preparation:''
    }
  );
  qte = 1;
  ps = inject(ProduitService);
  store = inject(Store);

  ngOnInit() {
    console.log(this.id());
    this.ps.findById(this.id()).subscribe(produit => {
      this.produit.set(produit);
      console.log(produit);
    })
  }

  addToCart() {
    this.store.dispatch({type: '[Cart] Add', orderLine: {product: this.produit(), price: this.produit().price * this.qte, quantity: this.qte}});
  }
}


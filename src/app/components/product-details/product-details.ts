import {Component, inject, input, OnInit, signal} from '@angular/core';
import {ProduitService} from '../../services/produit.service';
import {Product} from '../../models/product';

@Component({
  selector: 'app-product-details',
  imports: [
  ],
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
  ps = inject(ProduitService);

  ngOnInit() {
    console.log(this.id());
    this.ps.findById(this.id()).subscribe(produit => {
      this.produit.set(produit);
      console.log(produit);
    })
  }

}


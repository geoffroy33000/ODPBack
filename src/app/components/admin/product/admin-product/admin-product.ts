import {Component, inject, OnInit, signal} from '@angular/core';
import {Product} from '../../../../models/product';
import {ProduitService} from '../../../../services/produit.service';
import {RouterLink} from '@angular/router';
import {AdminProductDetailsFormComponent} from '../admin-product-details-form/admin-product-details-form';
import {CategoryService} from '../../../../services/category';

@Component({
  selector: 'app-admin-product',
  imports: [
    RouterLink,
    AdminProductDetailsFormComponent
  ],
  templateUrl: './admin-product.html',
  styleUrl: './admin-product.css',
})
export class AdminProductComponent implements OnInit {

  isCreating: boolean = false;

  produits = signal<Product[]>([]);
  product = signal<Product>({
    name: '',
    description: '',
    composition: '',
    idealFor: '',
    theLittleExtra: '',
    category: [{
      id: 1,
      name: 'Tisanes bien-être'
    }],
    weight: 0,

    preparation: '',
    price: 0,
  });
  erreur = signal<string | null>(null);

  ps = inject(ProduitService)

  cs = inject(CategoryService)

  ngOnInit() {
    this.ps.findAll().subscribe({
      next: res => {
        this.produits.set(res)

      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors du chargement des produits ");
      }
    })
  }

  create() {
    this.isCreating = true;
  }

  save(product: Product) {
    this.ps.save(product).subscribe({
      next: p => {
        this.produits.set([...this.produits(), p])
        this.isCreating = false;
      },
      error: (err) => {
        this.erreur.set("problème lors de l'ajout du produit : " + err.message);
      }
    })
  }

  cancel() {
    this.isCreating = false;
  }

  delete(id: number | undefined = 0) {
    this.ps.remove(id).subscribe({
        next: res => {
          this.produits.update(produits => produits.filter(p => p.id !== id))
        },
        error: (err) => {
          this.erreur.set("problème lors de la suppression du produit : " + err.message);
        },
      },
    )
  }

}

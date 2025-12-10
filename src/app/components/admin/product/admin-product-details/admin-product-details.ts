import {Component, inject, input, model, OnInit} from '@angular/core';
import {Product} from '../../../../models/product';
import {FormsModule} from '@angular/forms';
import {ProduitService} from '../../../../services/produit.service';
import {AdminProductDetailsFormComponent} from '../admin-product-details-form/admin-product-details-form';
import {Router} from '@angular/router';

@Component({
  selector: 'app-admin-product-details',
  imports: [FormsModule, AdminProductDetailsFormComponent],
  templateUrl: './admin-product-details.html',
  styleUrl: './admin-product-details.css',
})
export class AdminProductDetailsComponent implements OnInit {
    produit = model.required<Product>();
    id = input.required<number>();
    router = inject(Router);

    ps = inject(ProduitService)

    ngOnInit() {
      this.ps.findById(this.id()).subscribe(produit => {
        this.produit.set(produit);
      })
    }

    update() {
      this.ps.update(this.produit(), this.id()).subscribe({
        next: res => {
          console.log("Produit mis à jour :", res);
          this.router.navigateByUrl('/admin/produits');
        },
        error: err => {
          console.error("Erreur lors de la mise à jour du produit :", err);
        }
    })
    }

    cancel() {
      this.router.navigateByUrl('/admin/produits');
    }
}

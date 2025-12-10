import { Component, inject, OnInit, signal } from '@angular/core';
import { Product } from '../../models/product';
import { ProduitService } from '../../services/produit.service';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../models/category';

@Component({
  selector: 'app-boutique',
  imports: [RouterLink],
  templateUrl: './boutique.html',
  styleUrl: './boutique.css',
})
export class BoutiqueComponent implements OnInit {
  produits = signal<Product[]>([]);
  erreur = signal<string | null>(null);

  ps = inject(ProduitService);
  router = inject(Router);
  categories: Category[] = [{ name: 'Tisanes bien-être' }, { name: 'Tisanes sportive' }];
  ngOnInit() {
    this.ps.findAll().subscribe({
      next: (res) => {
        this.produits.set(res);
      },
      error: (err) => {
        console.log(err);
        this.erreur.set('problème lors du chargement des produits ');
      },
    });
  }

  filter(event: Event) {
    const category = (event.target! as HTMLSelectElement).value;
    if (category != '-- sélectionner une catégorie --') {
      this.ps.findByCategory(category).subscribe({
        next: (res) => {
          this.produits.set(res);
        },
      });
    } else {
      this.ps.findAll().subscribe({
        next: (res) => {
          this.produits.set(res);
        },
        error: (err) => {
          console.log(err);
          this.erreur.set('problème lors du chargement des produits ');
        },
      });
    }
  }
}

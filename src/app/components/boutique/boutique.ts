import {Component, inject, OnInit, signal} from '@angular/core';
import {Product} from '../../models/product';
import {ProduitService} from '../../services/produit.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-boutique',
  imports: [
    RouterLink
  ],
  templateUrl: './boutique.html',
  styleUrl: './boutique.css',
})
export class BoutiqueComponent implements OnInit {

  produits = signal<Product[]>([]);
  erreur = signal<string | null>(null);

  ps = inject(ProduitService)

  ngOnInit() {
    this.ps.findAll().subscribe({
      next: res => {
        this.produits.set(res)

      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors du chargement des personnes ");
      }
    })
  }


}

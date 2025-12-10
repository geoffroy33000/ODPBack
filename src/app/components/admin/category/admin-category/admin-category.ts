import {Component, inject, OnInit, signal} from '@angular/core';
import {Category} from '../../../../models/category';
import {CategoryService} from '../../../../services/category';
import {AdminProductDetailsFormComponent} from '../../product/admin-product-details-form/admin-product-details-form';
import {FormsModule} from '@angular/forms';
import {AdminCategoryDetailsFormComponent} from '../admin-category-details-form/admin-category-details-form';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-admin-category',
  imports: [
    FormsModule,
    AdminCategoryDetailsFormComponent,
    RouterLink
  ],
  templateUrl: './admin-category.html',
  styleUrl: './admin-category.css',
})
export class AdminCategoryComponent implements OnInit {
  isCreating: boolean = false;

  categories = signal<Category[]>([]);
  erreur = signal<string | null>(null);
  category = signal<Category>({
    name: ''
  });

  cs = inject(CategoryService)

  ngOnInit() {
    this.cs.findAll().subscribe({
      next: res => {
        this.categories.set(res)

      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors du chargement des catégories ");
      }
    })
  }

  create() {
    this.isCreating = true;
  }

  save(category: Category) {
    this.cs.save(category).subscribe({
      next: c => {
        this.categories.set([...this.categories(), c])
        this.isCreating = false;
      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors de la sauvegarde de la catégorie ");
      }
    })
  }

  cancel() {
    this.isCreating = false;
  }

  delete(id: number | undefined = 0) {
    this.cs.remove(id).subscribe({
      next: () => {
        this.categories.set(this.categories().filter(c => c.id !== id))
      },
      error: (err) => {
        console.log(err);
        this.erreur.set("problème lors de la suppression de la catégorie ");
      }
    })
  }
}

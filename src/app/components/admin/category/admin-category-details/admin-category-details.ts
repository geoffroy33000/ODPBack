import {Component, inject, input, model, OnInit} from '@angular/core';
import {Category} from '../../../../models/category';
import {Router} from '@angular/router';
import {CategoryService} from '../../../../services/category';
import {AdminProductDetailsFormComponent} from '../../product/admin-product-details-form/admin-product-details-form';
import {AdminCategoryDetailsFormComponent} from '../admin-category-details-form/admin-category-details-form';

@Component({
  selector: 'app-admin-category-details',
  imports: [
    AdminProductDetailsFormComponent,
    AdminCategoryDetailsFormComponent
  ],
  templateUrl: './admin-category-details.html',
  styleUrl: './admin-category-details.css',
})
export class AdminCategoryDetailsComponent implements OnInit {
  category = model.required<Category>()
  id = input.required<number>();
  router = inject(Router);

  cs = inject(CategoryService)

  ngOnInit() {
    this.cs.findById(this.id()).subscribe(category => {
      this.category.set(category);
    })
  }

  update() {
    this.cs.update(this.category(), this.id()).subscribe({
      next: res => {
        console.log("Catégorie mise à jour :", res);
        this.router.navigateByUrl('/admin/category');
      },
      error: err => {
        console.error("Erreur lors de la mise à jour de la catégorie :", err);
      }
  })
  }

  cancel() {
    this.router.navigateByUrl('/admin/category');
  }
}

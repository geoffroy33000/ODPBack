import {Component, signal} from '@angular/core';
import {Category} from '../../models/category';

@Component({
  selector: 'app-admin-category',
  imports: [],
  templateUrl: './admin-category.html',
  styleUrl: './admin-category.css',
})
export class AdminCategoryComponent {
    categories = signal<Category[]>([]);
    erreur = signal<string | null>(null);
}

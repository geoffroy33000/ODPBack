import {Component, model, output} from '@angular/core';
import {Product} from '../../../../models/product';
import {FormsModule} from '@angular/forms';
import {Category} from '../../../../models/category';

@Component({
  selector: 'app-admin-product-details-form',
  imports: [
    FormsModule
  ],
  templateUrl: './admin-product-details-form.html',
  styleUrl: './admin-product-details-form.css',
})
export class AdminProductDetailsFormComponent {
  product = model.required<Product>();

  categories = model<Category[]>();

  onSubmit = output<void>();
  envoyer() {
    this.onSubmit.emit()
  }

  onCancel = output<void>();
  cancel() {
    this.onCancel.emit()
  }
}

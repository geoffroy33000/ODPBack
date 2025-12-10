import {Component, model, output} from '@angular/core';
import {Product} from '../../../../models/product';
import {FormsModule} from '@angular/forms';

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

  onSubmit = output<void>();
  envoyer() {
    this.onSubmit.emit()
  }

  onCancel = output<void>();
  cancel() {
    this.onCancel.emit()
  }
}

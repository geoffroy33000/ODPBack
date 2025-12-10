import {Component, model, output} from '@angular/core';
import {Category} from '../../../../models/category';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-admin-category-details-form',
  imports: [FormsModule],
  templateUrl: './admin-category-details-form.html',
  styleUrl: './admin-category-details-form.css',
})
export class AdminCategoryDetailsFormComponent {
  category = model.required<Category>();

  onSubmit = output<void>()
  envoyer() {
    this.onSubmit.emit()
  }

  onCancel = output<void>()
  cancel() {
    this.onCancel.emit()
  }

}

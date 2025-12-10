import {Component, model, output} from '@angular/core';
import {Product} from '../../../../../models/product';
import {User} from '../../../../../models/user';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-admin-user-details-form',
  imports: [
    FormsModule
  ],
  templateUrl: './admin-user-details-form.html',
  styleUrl: './admin-user-details-form.css',
})
export class AdminUserDetailsFormComponent {
  user = model.required<User>();

  onSubmit = output<void>();
  envoyer() {
    this.onSubmit.emit()
  }

  onCancel = output<void>();
  cancel() {
    this.onCancel.emit()
  }
}
